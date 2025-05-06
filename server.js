// Imports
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
const {baseSurvey, patientSurvey} = require('./data/surveyStr.js');
const csv = require('csv-parser');
const UserAccountModel = require('./models/UserAccountModel.js');

// Import models
const { Survey, ModuleType } = require('./data/survey');
const SurveyModel = require('./models/Survey');
const { SurveyDef, SurveyResponse } = require('./data/survey.js');
const { AuditModule, PatientModule, WebSurveyModule } = require('./data/module.js');
const config = require('./config');
const { connectToDatabase } = require('./database');

const fileUpload = require('express-fileupload');
const PatientModuleModel = require('./models/PatientModule.js');
const HealthFacilityModel = require('./models/HealthFacility.js');
const { holisticScoreTrendAll, avgWaitTime } = require('./data/reporting.js');

// Create Express app and setup DB
const app = express();
const PORT = process.env.PORT || 3001;
const db = connectToDatabase();
const surveyModel = new SurveyModel(db);
const healthFacModel = new HealthFacilityModel(db);
const textSurveyModel = new PatientModuleModel(db);
const stmt = db.prepare("PRAGMA table_info(UserAccount)");
console.log("📋 UserAccount Table Structure:", stmt.all());


// Set up localization
const i18n = new I18n({
  locales: ['en', 'sp'],
  directory: path.join(__dirname, 'locales')
});

// Compile custom.scss into CSS
let compressedCss = sass.compile("scss/custom.scss", { style: "compressed" });

/********************************
 * Express Middleware Setup
 ********************************/
app.use(express.static('public'));
app.use('/bootstrap', express.static(__dirname + '/node_modules/bootstrap/dist/'));
app.use(cookieParser());
app.use(expressLayouts);
app.set('layout', 'layouts/basePage');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(i18n.init);

app.use(fileUpload(
  {
    'tempFileDir': '/tmp/',
    'useTempFiles': true
  }
));

// Setup session and Passport
app.use(session({
  secret: 'super-secret-key',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Body parser for form data
// Middleware to handle changing i18n language
app.use((req, res, next) => {
    if(req.cookies && req.cookies['lang']) {  // Get locale from cookie if set explicitly
        i18n.setLocale(req, req.cookies['lang']);
    }
    if(req.query['lang']) {  // Allow setting locale explicitly, stored in a cookie
        i18n.setLocale(req, req.query['lang']);
        res.cookie('lang', req.query['lang'], { maxAge: 900000, httpOnly: true });
    }
    res.locals.__ = res.__.bind(req);       
    res.locals.locale = req.getLocale();
    res.locals.active = '';               
    next();
});

  // Patch res.render to always include __ and active
app.use((req, res, next) => {
    const originalRender = res.render;
    res.render = function(view, options = {}, callback) {
      options.__ = options.__ || res.__;
      options.active = options.active || res.locals.active || '';
      return originalRender.call(this, view, options, callback);
    };
    next();
  });
  

// Use body-parser middleware to parse URL-encoded and JSON data sent via POST requests.
// The { extended: false } option tells body-parser to use the classic encoding.
// !! It's important that these middlewares are defined BEFORE the routes.
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Setup request logging
const accessLogStream = fs.createWriteStream(path.join(__dirname, config.LOG_FILE), { flags: 'a' });
app.use(morgan('combined', { stream: accessLogStream }));

/********************************
 * Passport Local Strategy Setup
 ********************************/
passport.use(new LocalStrategy({
    usernameField: 'phone',
    passwordField: 'password',
    passReqToCallback: true
  }, async (req, phone, password, done) => {
    try {
      const user = userAccountModel.findByPhone(phone);
      if (!user) {
        return done(null, false, { message: 'User not found' });
      }
  
      const match = await bcrypt.compare(password, user.auth);
      if (!match) {
        return done(null, false, { message: 'Incorrect password' });
      }
  
      // ✅ Step 1: Add this check below password
      if (user.userType !== req.body.accountType) {
        return done(null, false, { message: 'Account type mismatch' });
      }
  
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }));
  
  
  

  passport.serializeUser((user, done) => {
    done(null, user.phoneNumber); 
  });
  
  
  passport.deserializeUser((phoneNumber, done) => {
    const user = userAccountModel.findByPhone(phoneNumber);
    if (!user) return done(new Error('User not found'));
    done(null, user);
  });
  
  
  
// Middleware to protect routes
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

const userAccountModel = new UserAccountModel(db);

/********************************
 * Page Routes
 ********************************/

// Load index page:
app.get('/', (req, res) => {
  res.render('index', { active: 'home', res });
});

// Load login page:
app.get('/login', (req, res) => {
  res.render('login', { active: 'login', res });
});

// Handle login POST request
app.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
      if (err) return next(err);
      if (!user) {
        return res.render('login', { 
          active: 'login', 
          res, 
          errorMessage: info.message 
        });
      }
  
      req.logIn(user, (err) => {
        if (err) return next(err);
  
        // ✅ Use correct field: user.userType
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

// Load medical page:
app.get('/medical', ensureAuthenticated, (req, res) => {
  const govFeedbacks = [
    { source: "Health Admin", message: "Update vaccine protocol by June." },
    { source: "System Notice", message: "Your data compliance audit is scheduled." }
  ];
  res.render('medical', { active: 'medical', res, govFeedbacks });
});

// Load reports page:
app.get('/report', (req, res) => {

  const allSurveys = surveyModel.findAll();

  res.render('report',
      {
          "active": "report",
          "res": res,
          "surveys": allSurveys
      }
  );
});

app.get('/survey', (req, res) => {
    const lang = req.query.lang === 'sw' ? 'sw' : 'en';
    res.render('survey', { survey: patientSurvey, active: 'survey', lang: lang, res });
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


//hardcoded for testing
const users = [
    { phone: '2408108119', password: 'adminpass', accountType: 'admin' },
    { phone: '2408108119', password: 'medicalpass', accountType: 'med-fac' }
];

// Handle login POST request
app.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.render('login', { 
        active: 'login', 
        res, 
        errorMessage: info.message 
      });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);

      // ✅ Use correct field: user.userType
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

// Load medical page:
app.get('/medical', ensureAuthenticated, (req, res) => {
  const govFeedbacks = [
    { source: "Health Admin", message: "Update vaccine protocol by June." },
    { source: "System Notice", message: "Your data compliance audit is scheduled." }
  ];
  res.render('medical', { active: 'medical', res, govFeedbacks });
});

// Load report page:
app.get('/report', (req, res) => {
  const allSurveys = surveyModel.findAll();
  res.render('report', {
    active: 'report',
    res,
    surveys: allSurveys
  });
});


app.get('/survey', (req, res) => {
    const lang = req.query.lang === 'sw' ? 'sw' : 'en';
    res.render('survey', { survey: patientSurvey, active: 'survey', lang: lang, res });
  });
  

// Handling survey submission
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

        res.redirect('/admin')
        // res.render('admin', {
        //     active: 'admin',
        //     res: res,
        //     feedbacks: [],
        //     successMessage: 'Data uploaded!'
        // });
    });
});

// Load compiled stylesheet:
app.get('/css/compiled.css', (req, res) => {
  if (config.DEBUG) compressedCss = sass.compile("scss/custom.scss", { style: "compressed" });
  res.set('Content-Type', 'text/css');
  res.send(compressedCss.css);
});
  


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
