const assert = require('assert');

const Survey = require('../data/survey');
const SurveyDef = Survey.SurveyDef;
const SurveyQuestion = Survey.SurveyQuestion;
const SurveyResponse = Survey.SurveyResponse;

const SurveyModel = require('../models/Survey');
const baseSurvey = require('../data/surveyDef').baseSurvey;
const connectTestDatabase = require('../test-database');

describe('SurveyModel (Database Tests)', function() {
    let db;
    let surveyModel;

    before(
        function() {
            db = connectTestDatabase();
            surveyModel = new SurveyModel(db);
        }
    );

    after(
        function() {
            db.close();
        }
    );

    it('should create a new survey', function() {
        let survey = new SurveyResponse(
            baseSurvey,
            [1,2,3,4,5,6,7,8]
        );

        survey.memo = "Hello World!";
        
        const result = surveyModel.create(survey);

        // Verify record in the DB
        const row = db.prepare('SELECT * FROM Survey WHERE ID = ?').get(result.id);
        assert.ok(row, 'Survey row should exist in the database');
        assert.strictEqual(row.memo, "Hello World!");
        assert.strictEqual(row.q_service, 8);
        assert.ok(row.uploadDate, 'uploadDate timestamp should exist in the database');

        // Clean UpPlayer
        // playerModel.delete(result);
    });
});