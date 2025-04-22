const { SurveyDef, SurveyQuestion, ModuleType } = require('./survey.js');

class Module{
    constructor(surveyDef, moduleType, resp){
        this.surveyDef = surveyDef;
        this.moduleType = moduleType;

        this.questions = this.surveyDef.questions;
        this.responses = resp
    }
}

class AuditModule extends Module{
    constructor(resp){
        super(AuditModule.def, ModuleType.Audit, resp);
    }
    static def = new SurveyDef([
        new SurveyQuestion('q_facility_name', { en: 'facility name' }, { en: 'Enter facility name.' }),
        new SurveyQuestion('q_cleanliness', { en: 'cleanliness' }, { en: 'Rate the facility cleanliness (1-5).' }),
        new SurveyQuestion('q_equipment', { en: 'equipment' }, { en: 'Are the medical tools adequate?' }),
        new SurveyQuestion('q_staff_behavior', { en: 'staff behavior' }, { en: 'How would you describe the staff’s behavior?' })
    ]);
}

class PatientModule extends Module{
    constructor(resp){
        super(PatientModule.def, ModuleType.PatientSurvey, resp);
    }
    static def = new SurveyDef([
        new SurveyQuestion('q_patient_id', { en: 'patient ID' }, { en: 'Enter your patient ID.' }),
        new SurveyQuestion('q_symptoms', { en: 'symptoms' }, { en: 'List your current symptoms.' }),
        new SurveyQuestion('q_duration', { en: 'duration' }, { en: 'How long have you experienced them?' }),
        new SurveyQuestion('q_medication', { en: 'medication' }, { en: 'Are you currently on any medication?' })
    ]);
}

class WebSurveyModule extends Module{
    constructor(resp){
        super(WebSurveyModule.def, ModuleType.WebSurvey, resp);
    }
    static def = new SurveyDef([
        new SurveyQuestion('q_fullname', { en: 'full name' }, { en: 'What is your full name?' }),
        new SurveyQuestion('q_age', { en: 'age' }, { en: 'How old are you?' }),
        new SurveyQuestion('q_sex', { en: 'sex' }, { en: 'What is your sex?' }),
        new SurveyQuestion('q_pregnant', { en: 'pregnant' }, { en: 'Are you currently pregnant?' }),
        new SurveyQuestion('q_services', { en: 'services' }, { en: 'What services are you seeking today?' })
    ], ModuleType.WebSurvey);
}

module.exports = {AuditModule, PatientModule, WebSurveyModule};
