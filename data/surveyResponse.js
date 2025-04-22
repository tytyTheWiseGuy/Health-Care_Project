
const { baseSurvey } = require("./surveyStr").default;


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
    constructor(responses,
        name='', memo='', uploadedBy=null, moderatedBy=null, uploadDate=Date.now(), moderatedDate=null, 
           moderationStatus=ModStatus.UnApproved, moderationComment=null, moduleType=null,
           auditID=null, patientID=null, webID=null
    ) {
        this.surveyDef = baseSurvey;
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
        if(responses.length != this.surveyDef.questions.length) {
            throw new Error("Number of responses does not match number of questions.");
        }
    }

    getResponseFor(questionNumber) {
        return this.responses[questionNumber];
    }
}

module.exports = SurveyResponse;