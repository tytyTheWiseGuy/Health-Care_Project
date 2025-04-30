
const { baseSurvey } = require("./surveyStr");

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