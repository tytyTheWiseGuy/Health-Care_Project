// ===========================
// Imports and Dependencies
// ===========================
const fs = require('fs');
const express = require('express');
const bcrypt = require('bcrypt');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const sass = require('sass');
const { I18n } = require('i18n');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { baseSurvey, patientSurvey } = require('./data/surveyStr.js');
const csv = require('csv-parser');


// ===========================
// Model Imports
// ===========================
const UserAccountModel = require('./models/UserAccountModel.js');
const { Survey, ModuleType } = require('./data/survey');
const SurveyModel = require('./models/Survey');
const { SurveyDef, SurveyResponse } = require('./data/survey.js');
const RedFlagSystem = require('./data/redFlag');
const { AuditModule, PatientModule, WebSurveyModule } = require('./data/module.js');
const PatientModuleModel = require('./models/PatientModule.js');
const config = require('./config');
const { connectToDatabase } = require('./database');

const fileUpload = require('express-fileupload');
const HealthFacilityModel = require('./models/HealthFacility.js');
const { holisticScoreTrendAll, avgWaitTime } = require('./data/reporting.js');

// Create Express app and setup DB
// ===========================
// Express App Setup
// ===========================
const app = express();
const PORT = process.env.PORT || 3001;
const db = connectToDatabase();
const healthFacilityModel = new HealthFacilityModel(db);

const userAccountModel = new UserAccountModel(db);
const surveyModel = new SurveyModel(db);
const healthFacModel = new HealthFacilityModel(db);
const textSurveyModel = new PatientModuleModel(db);
const stmt = db.prepare("PRAGMA table_info(UserAccount)");
console.log("\ud83d\udccb UserAccount Table Structure:", stmt.all());

// ===========================
// Localization
// ===========================
const i18n = new I18n({ locales: ['en', 'sp'], directory: path.join(__dirname, 'locales') });

// ===========================
// Middleware Configuration
// ===========================
let compressedCss = sass.compile("scss/custom.scss", { style: "compressed" });
app.use(express.static('public'));
app.use('/bootstrap', express.static(__dirname + '/node_modules/bootstrap/dist/'));
app.use(cookieParser());
app.use(expressLayouts);
app.set('layout', 'layouts/basePage');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(i18n.init);
app.use(fileUpload({ tempFileDir: '/tmp/', useTempFiles: true }));
app.use(session({ secret: 'super-secret-key', resave: false, saveUninitialized: false }));  // TODO: Generate random key for instance
app.use(passport.initialize());
app.use(passport.session());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ===========================
// Localization Helpers
// ===========================
app.use((req, res, next) => {
  if (req.cookies?.lang) i18n.setLocale(req, req.cookies.lang);
  if (req.query.lang) {
    i18n.setLocale(req, req.query.lang);
    res.cookie('lang', req.query.lang, { maxAge: 900000, httpOnly: true });
  }
  res.locals.__ = res.__.bind(req);
  res.locals.locale = req.getLocale();
  res.locals.active = '';
  next();
});

app.use((req, res, next) => {
  const originalRender = res.render;
  res.render = function(view, options = {}, callback) {
    options.__ = options.__ || res.__;
    options.active = options.active || res.locals.active || '';
    return originalRender.call(this, view, options, callback);
  };
  next();
});

// ===========================
// Logging
// ===========================
const accessLogStream = fs.createWriteStream(path.join(__dirname, config.LOG_FILE), { flags: 'a' });
app.use(morgan('combined', { stream: accessLogStream }));

// ===========================
// Passport Configuration
// ===========================
passport.use(new LocalStrategy({
  usernameField: 'phone',
  passwordField: 'password',
  passReqToCallback: true
}, async (req, phone, password, done) => {
  try {
    const user = userAccountModel.findByPhone(phone);
    if (!user) return done(null, false, { message: 'User not found' });
    const match = await bcrypt.compare(password, user.auth);
    if (!match) return done(null, false, { message: 'Incorrect password' });
    if (user.userType !== req.body.accountType) return done(null, false, { message: 'Account type mismatch' });
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => done(null, user.phoneNumber));
passport.deserializeUser((phoneNumber, done) => {
  const user = userAccountModel.findByPhone(phoneNumber);
  if (!user) return done(new Error('User not found'));
  done(null, user);
});

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

// ===========================
// Routes
// ===========================
app.get('/', (req, res) => res.render('index', { active: 'home', res }));
app.get('/login', (req, res) => res.render('login', { active: 'login', res }));
app.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/login');
    });
  });
});

app.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.render('login', { active: 'login', res, errorMessage: info.message });
    req.logIn(user, err => {
      if (err) return next(err);
      if (user.userType === 'admin') return res.redirect('/admin');
      if (user.userType === 'med-fac') return res.redirect('/medical');
      return res.redirect('/login');
    });
  })(req, res, next);
});

// Logout route
app.get('/logout', (req, res, next) => {
    req.logout(err => {
      if (err) return next(err);
      req.session.destroy(() => {
        res.clearCookie('connect.sid'); // Optional: clear cookie
        res.redirect('/login');
      });
    });
  });

// Load admin page:
// app.get('/admin', (req, res) => {
app.get('/admin', ensureAuthenticated, (req, res) => {
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Get past week of trend
  const weekScores = holisticScoreTrendAll(surveyModel, healthFacModel, textSurveyModel, new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), 6);
  let pairedSeries = {};
  
  let day = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000);

  let dows = [];

  weekScores.forEach(weekScore => {
    pairedSeries[daysOfWeek[day.getDay()]] = weekScore;
    dows = [...dows, daysOfWeek[day.getDay()]];
    day = new Date(day.getTime() + 24 * 60 * 60 * 1000);  // next day
  });
  res.render('admin', { active: 'admin', res, feedbacks: [] , dows: dows, series: weekScores, waittime: avgWaitTime(surveyModel, textSurveyModel)});
});

app.get('/register', ensureAuthenticated, (req, res) => {
  if (req.user.userType !== 'admin') return res.redirect('/login');
  res.render('register', { active: 'register', res });
});

app.post('/register', ensureAuthenticated, async (req, res) => {
  if (req.user.userType !== 'admin') return res.redirect('/login');
  const { userName, email, phoneNumber, password, region, dateOfBirth, userType } = req.body;
  try {
    if (userAccountModel.findByPhone(phoneNumber)) {
      return res.render('register', { active: 'register', res, errorMessage: 'A user with that phone number already exists.' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const dateCreated = new Date().toISOString();
    userAccountModel.create(dateCreated, userName, email, region, phoneNumber, hashed, dateOfBirth, userType);
    res.render('register', { active: 'register', res, successMessage: '✅ New user successfully registered.' });
  } catch (err) {
    console.error('❌ Error registering new user:', err);
    res.render('register', { active: 'register', res, errorMessage: '❌ Failed to register user.' });
  }
});

app.get('/admin', ensureAuthenticated, (req, res) => res.render('admin', { active: 'admin', res, feedbacks: [] }));
app.get('/medical', ensureAuthenticated, (req, res) => {
  const govFeedbacks = [
    { source: "Health Admin", message: "Update vaccine protocol by June." },
    { source: "System Notice", message: "Your data compliance audit is scheduled." }
  ];
  res.render('medical', { active: 'medical', res, govFeedbacks });
});

app.get('/report', (req, res) => {
  const allSurveys = surveyModel.findAll();
  const redFlag = new RedFlagSystem({
    individualRating: 3,
    averageRating: 3.5,
    consecutiveLowRatings: 2
  });
  
  const flagResults = redFlag.checkSurveyResponses(allSurveys);
  
  res.render('report', {
    active: 'report',
    res,
    surveys: allSurveys,
    flagResults: flagResults
  });
});

app.get('/facilities/:id', ensureAuthenticated, (req, res) => {
    const id = req.params.id;
    const facility = healthFacilityModel.getById(id);
    const feedbacks = []; // Later: get from reportModel if needed
  
    if (!facility) return res.status(404).send('Facility not found');
  
    console.log("Facility:", facility);

    res.render('showfacilities', {
      facilityMatches: [facility], // wrap in array so .forEach works
      res
    });
  });
  
  
app.get('/survey', (req, res) => {
  const lang = req.query.lang === 'sw' ? 'sw' : 'en';
  res.render('survey', { survey: patientSurvey, active: 'survey', lang: lang, res });
});

app.get('/facilities', (req, res) => {
  console.log(JSON.stringify(healthFacModel.getAll()));
  res.render('showfacilities', { active: 'survey', res, facilityMatches: healthFacModel.getAll()});
});

app.post('/submit-survey', (req, res) => {
    const responses = req.body;

    if (!responses || Object.keys(responses).length === 0) {
        return res.status(400).send('No survey data received');
    }

    console.log('Received responses:', responses);

    try {
        const responseValues = Object.values(responses); 
        const surveyResponse = new SurveyResponse(
            PatientModule.def,
            responseValues,  
            '', '', null, null,
            Date.now(), null,
            0, null,
            ModuleType.PatientModule 
        );
        console.log('Survey response:', surveyResponse);
        res.send('Survey submitted successfully!');
    } catch (err) {
        console.error('Error processing survey:', err);
        res.status(500).send('Error: ' + err.message);
    }
});
  
// Endpoint to which the csv file upload goes
app.post('/upload-csv', function(req, res) {
    console.log(req.files.csvFile); // the uploaded file object

    const surveyModel = new SurveyModel(db);
    const textSurveyModel = new PatientModuleModel(db);

    let results = [];
    fs.createReadStream(req.files.csvFile.tempFilePath).pipe(csv())
    .on('data', (data) => results.push(data)) 
    .on('end', () => {
        results.forEach(element => {
            let resp_arr = [];
            let resp_arr_module = [];
            console.log(element);

            baseSurvey.enumerateColumnNames().forEach(
                q => {
                    console.log(q);
                    resp_arr.push(element[q]);
                }
            );

            PatientModule.def.enumerateColumnNames().forEach(
                q => {
                    console.log(q);
                    resp_arr_module.push(element[q]);
                }
            );

            console.log(resp_arr);
            console.log(resp_arr_module);

            const survey = new SurveyResponse(baseSurvey, resp_arr);
            const patModule = new PatientModule(resp_arr_module);
            survey.moduleType = ModuleType.PatientSurvey;
            survey.patientID = textSurveyModel.create(patModule).id;
            surveyModel.create(survey);
        });

        res.redirect('/admin');
        // res.render('admin', {
        //     active: 'admin',
        //     res: res,
        //     feedbacks: [],
        //     successMessage: 'Data uploaded!'
        // });
    });
  // const responses = req.body;
  // if (!responses || Object.keys(responses).length === 0) return res.status(400).send('No survey data received');
  // try {
  //   const responseValues = Object.values(responses);
  //   const surveyResponse = new SurveyResponse(PatientModule.def, responseValues, '', '', null, null, Date.now(), null, 0, null, ModuleType.PatientModule);
  //   console.log('Survey response:', surveyResponse);
  //   res.send('Survey submitted successfully!');
  // } catch (err) {
  //   console.error('Error processing survey:', err);
  //   res.status(500).send('Error: ' + err.message);
  // }
});

app.get('/css/compiled.css', (req, res) => {
  if (config.DEBUG) compressedCss = sass.compile("scss/custom.scss", { style: "compressed" });
  res.set('Content-Type', 'text/css');
  res.send(compressedCss.css);
});

// ===========================
// Start Server
// ===========================
app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));
