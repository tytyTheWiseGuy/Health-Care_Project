const assert = require('assert');

const {AuditModule, PatientModule, WebSurveyModule} = require('../data/module');
const PatientModuleModel = require('../models/PatientModule');
const Survey = require('../data/survey');
const SurveyDef = Survey.SurveyDef;
const SurveyQuestion = Survey.SurveyQuestion;
const SurveyResponse = require('../data/surveyResponse');

const SurveyModel = require('../models/Survey');
const baseSurvey = require('../data/surveyStr').baseSurvey;
const connectTestDatabase = require('../test-database');

describe('SurveyModel (Database Tests)', function() {
    let db;
    let surveyModel, patientSurveyModel;

    before(
        function() {
            db = connectTestDatabase();
            surveyModel = new SurveyModel(db);
            patientSurveyModel = new PatientModuleModel(db);
        }
    );

    after(
        function() {
            db.close();
        }
    );

    it('should create a new patient survey', function() {
        let survey = new SurveyResponse(
            [1,2,3,4,5,6,7,8]
        );

        let module = new PatientModule([
            1, "blah blah blah", 12, 1
        ]);

        survey.moduleType = module.moduleType;
        survey.patientID = patientSurveyModel.create(module).id;
        
        const result = surveyModel.create(survey);

        // Verify record in the DB
        const row = db.prepare('SELECT * FROM PatientModule WHERE ID = ?').get(survey.patientID);
        assert.ok(row, 'Survey row should exist in the database');

        // Clean up
        surveyModel.delete(result);
    });

    // it('should be able to query patient surveys', function() {
    //     let survey = new SurveyResponse(
    //         [1,2,3,4,5,6,7,8]
    //     );
    //     const result = surveyModel.create(survey);

    //     // Select it
    //     const selected = surveyModel.getById(result.id);

    //     // Confirm
    //     assert.equal(selected.uploadDate, survey.uploadDate);
    //     assert.equal(selected.moderationStatus, survey.moderationStatus);
    //     assert.equal(selected.surveyDef, survey.surveyDef);

    //     // Clean up
    //     surveyModel.delete(result);
    // });
});