/* For representing surveys
 * Survey questions are hardcoded, as the responses are stored directly in database columns unique to each question.
 * Survey questions are language-dependent.
 */

/**
 * Moderation status
 */
const ModStatus = Object.freeze({
    UnApproved: 0,  // Pre-approval
    Approved: 1,    // Approved by an admin
    Denied: 2,      // Denied by an admin
    Appealed: 3     // Denial appealed by another admin
});

/**
 * Set of questions on top of the base survey info
 */
const ModuleType = Object.freeze({
    Audit: 0,
    PatientSurvey: 1,
    WebSurvey: 2
});



class SurveyResponse {
    constructor(surveyDef, responses,
        name='', memo='', uploadedBy=null, moderatedBy=null, uploadDate=Date.now(), moderatedDate=null, 
           moderationStatus=ModStatus.UnApproved, moderationComment=null, moduleType=null,
           auditID=null, patientID=null, webID=null
    ) {
        this.surveyDef = surveyDef;
        this.responses = responses;

        this.name=name;
        this.memo = memo;
        this.uploadDate = uploadDate;
        this.uploadedBy = uploadedBy;
        this.moderatedBy = moderatedBy;
        this.moderatedDate = moderatedDate;
        this.moderationStatus = moderationStatus;
        this.moderationComment = moderationComment;
        this.moduleType = moduleType;
        this.auditID = auditID;
        this.patientID = patientID;
        this.webID = webID;

        // Ensure we can match questions to response values, 1:1
        if(responses.length != surveyDef.questions.length) {
            throw new Error("Number of responses does not match number of questions.");
        }
    }

    getResponseFor(questionNumber) {
        return this.responses[questionNumber];
    }
}

class SurveyQuestion {
    constructor(colName, shortName, questionText, options) {
        this.shortName = shortName;
        this.questionText = questionText;
        this.colName = colName;
    }

    nameIn(lang) {
        return this.shortName[lang];
    }

    questionIn(lang) {
        return this.questionText[lang];
    }
}

class SurveyDef {
    constructor(questions, moduleType=null){
        this.moduleType = moduleType;
        this.questions = questions;
    }

    enumerateQuestionNames(lang) {
        let questionNames = [];
        this.questions.forEach(q => {
            questionNames.push(q.nameIn(lang));
        });
        return questionNames;
    }

    enumerateQuestions(lang) {
        let questionNames = [];
        this.questions.forEach(q => {
            questionNames.push(q.questionIn(lang));
        });
        return questionNames;
    }

    enumerateColumnNames() {
        let questionNames = [];
        this.questions.forEach(q => {
            questionNames.push(q.colName);
        });
        return questionNames;
    }
}

module.exports = {
    SurveyDef,
    SurveyQuestion,
    SurveyResponse,
    ModuleType
};
