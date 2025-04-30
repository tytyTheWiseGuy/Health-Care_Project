// Imports
const fs = require('fs');
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const sass = require('sass');
const { I18n } = require('i18n');
var cookieParser = require('cookie-parser');

// Import models
const {Survey, ModuleType} = require('./data/survey')
const SurveyModel = require('./models/Survey');
const SurveyResponse = require('./data/survey.js');
const { AuditModule, PatientModule, WebSurveyModule } = require('./data/module.js');

// Local modules
const config = require('./config');
const { connectToDatabase } = require('./database');


// Compile CSS
let compressedCss = sass.compile("scss/custom.scss", {style: "compressed"});

// Set up localization
const i18n = new I18n({
    locales: ['en', 'sp'],
    directory: path.join(__dirname, 'locales')
});


/********************************
 * Express Setup
 */

// Create an instance of an Express application. This app object will be used to define routes and middleware.
const app = express();
const PORT = config.WEBAPP_PORT;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use public folder for static content
app.use(express.static('public'));

// Use Bootstrap
app.use('/bootstrap', express.static(__dirname + '/node_modules/bootstrap/dist/'));

// Enable use of layouts in ejs
app.use(expressLayouts);
app.set('layout', 'layouts/basePage');

// Init i18n middleware
app.use(i18n.init);

// File uploads
app.use(fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 },
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

// Need cookie parser before using
app.use(cookieParser());

// Middleware to handle changing i18n language
app.use((req, res, next) => {
    if(req.cookies && req.cookies['lang']) {  // Get locale from cookie if set explicitly
        i18n.setLocale(req, req.cookies['lang']);
    }
    if(req.query['lang']) {  // Allow setting locale explicitly, stored in a cookie
        i18n.setLocale(req, req.query['lang']);
        res.cookie('lang', req.query['lang'], { maxAge: 900000, httpOnly: true });
    }
    next();
});


// Use body-parser middleware to parse URL-encoded and JSON data sent via POST requests.
// The { extended: false } option tells body-parser to use the classic encoding.
// !! It's important that these middlewares are defined BEFORE the routes.
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Use Morgan for logging
var accessLogStream = fs.createWriteStream(path.join(__dirname, config.LOG_FILE), { flags: 'a' })
app.use(morgan('combined', { stream: accessLogStream }))

// Initialize DB Models
const db = connectToDatabase();

const surveyModel = new SurveyModel(db);

/********************************
 * Page Routes
 */

// Load index page:
app.get('/', (req, res) => {
    res.render('index',
        {
            "active": "home",
            "res": res
        }
    );
});

// Load login page:
app.get('/login', (req, res) => {
    res.render('login',
        {
            "active": "login",
            "res": res
        }
    );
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

// Load survey page:
app.get('/survey', (req, res) => {
    res.render('survey',
        {
            "active": "survey",
            "res": res,
            "survey": PatientModule
        }
    );
});

app.post('/submit-survey', (req, res) => {
    const { responses } = req.body;

    try {
        const surveyResponse = new SurveyResponse(
            WebSurveyModule.def,
            responses,
            '', '', null, null,
            Date.now(), null,
            0, null,
            ModuleType.WebSurvey
        );

        console.log('Web survey submitted:', surveyResponse);
        res.send('Web survey submitted successfully');
    } catch (err) {
        res.status(400).send('Error: ' + err.message);
    }
});

//hardcoded for testing
const users = [
    { phone: '2408108119', password: 'adminpass', accountType: 'admin' },
    { phone: '2408108119', password: 'medicalpass', accountType: 'med-fac' }
];

app.post('/login', (req, res) => {
    const { phone, accountType, password } = req.body;

    
    const user = users.find(u => u.phone === phone && u.accountType === accountType);

    if (!user) {
        return res.send('Invalid phone number or account type.');
    }

    
    if (user.password !== password) {
        return res.send('Incorrect password.');
    }

    
    if (user.accountType === 'admin') {
        return res.redirect('/admin');
    } else if (user.accountType === 'med-fac') {
        return res.redirect('/medical');
    } else {
        return res.redirect('/login');
    }
});


app.get('/medical', (req, res) => {
    const govFeedbacks = [
        { source: "Health Admin", message: "Update vaccine protocol by June." },
        { source: "System Notice", message: "Your data compliance audit is scheduled." }
    ];

    res.render('medical', {
        active: 'medical',
        res: res,
        govFeedbacks: govFeedbacks
    });
});


app.get('/admin', (req, res) => {
    res.render('admin', {
        active: 'admin',
        res: res,
        feedbacks: []
    });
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

            baseSurvey.enumerateQuestionNames('en').forEach(
                q => {
                    console.log(q);
                    resp_arr.push(element[q]);
                }
            );

            PatientModule.def.enumerateQuestionNames('en').forEach(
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

        res.render('admin', {
            active: 'admin',
            res: res,
            feedbacks: [],
            successMessage: 'Data uploaded!'
        });
    });
});

// Load compiled stylesheet:
app.get('/css/compiled.css', (req, res) => {

    if(config.DEBUG) {  // Only for debug, recompile stylesheet onload
        compressedCss = sass.compile("scss/custom.scss", {style: "compressed"});
    }

    res.set('Content-Type', 'text/css');
    res.send(compressedCss.css);
});


// Start the server and make it listen on the specified port.
// Once the server starts, it logs a message to the console indicating where it is running.
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
