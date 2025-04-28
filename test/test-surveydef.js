const assert = require('assert');

const {AuditModule, PatientModule, WebSurveyModule} = require('../data/module');
const PatientModuleModel = require('../models/PatientModule');
const Survey = require('../data/survey');
const SurveyDef = Survey.SurveyDef;

const connectTestDatabase = require('../test-database');
const { baseSurvey } = require('../data/surveyStr');

describe('SurveyDef (basic data abstraction)', function() {
    before(
        function() {
        }
    );

    after(
        function() {
        }
    );

    it('should enumerate questions', function() {
        assert.notStrictEqual(baseSurvey.enumerateQuestionNames('en'), [
            'language',
            'confirmation of confidentiality',
            'knowledge of 8-digit facility code',
            '8-digit facility code',
            'age',
            'sex',
            'pregnant?',
            'service sought'
        ]);
    });
});