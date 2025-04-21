/* Structures for dealing with the survey modules
 */

const surveyDef = require('surveyStr');

class Module{
    constructor(moduleType, questions){
        this.moduleType = moduleType;
        this.questions = questions
    }
}

class AuditModule extends Module{
    constructor(){
        super('Audit-obtained Information', surveyDef.auditSurvey);
    }
}

class PatientModule extends Module{
    constructor(){
        super('Patient Survey Information', surveyDef.patientSurvey);
    }
}

class WebSurveyModule extends Module{
    constructor(){
        super('Web Survey Information', surveyDef.webSurvey);
    }
}