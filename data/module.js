const Survey = require('./survey.js');
const SurveyDef = Survey.SurveyDef;
const SurveyQuestion = Survey.SurveyQuestion;
const { ModuleType } = require('./moduleTypes');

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
        new SurveyQuestion('q_consent', { en: 'consent' }, { en: 'Were you asked for permission or consent before a physical examination?' }),
        new SurveyQuestion('q_need', { en: 'service needed' }, { en: 'Did you receive all the services you needed?' }),
        new SurveyQuestion('q_whynot', { en: 'why not' }, { en: 'Why did you not receive all services?' }),
        new SurveyQuestion('q_time', { en: 'time' }, { en: 'Are you satisfied that you were attended on time?' }),
        new SurveyQuestion( 'q_vitals', { en: 'vitals' }, { en: 'Were your vital signs measured e.g temperature, weight, blood pressure, heart rate, height?' }),
        new SurveyQuestion( 'q_vitalstime', { en: 'vitals time' }, { en: 'How long did you wait to have your vital signs measured?' }),
        new SurveyQuestion( 'q_postvitals', { en: 'post vitals' }, { en: 'After vital signs, how long did you wait to receive care?' }),
        new SurveyQuestion( 'q_comfort', { en: 'comfort' }, { en: 'Were there places to sit comfortably while waiting?' }),
        new SurveyQuestion( 'q_condition', { en: 'condition' }, { en: 'Did the practitioner clearly explain your condition and diagnostic tests?' }),
        new SurveyQuestion( 'q_tests', { en: 'tests' }, { en: 'Were you able to get all the tests you needed?' }),
        new SurveyQuestion( 'q_testreason', { en: 'test reasons' }, { en: 'What was the reason you did not get some or all of the tests?' }),
        new SurveyQuestion( 'q_medicine', { en: 'medicine' }, { en: 'Were all the medicines you needed available?' }),
        new SurveyQuestion( 'q_medicinereasons', { en: 'medicine reasons' }, { en: 'Why did you not get all the medicine?' }),
        new SurveyQuestion( 'q_inform', { en: 'inform' }, { en: 'Were you informed about how to take the medicine you were given?' }),
        new SurveyQuestion( 'q_privacy', { en: 'privacy' }, { en: 'Were you satisfied with privacy during the examination and treatment?' }),
        new SurveyQuestion( 'q_cleanliness', { en: 'cleanliness' }, { en: 'How satisfied were you with the cleanliness and condition of the facility?' }),
        new SurveyQuestion( 'q_respect', { en: 'respect' }, { en: 'Are you satisfied that you were addressed and treated politely and respectfully?' }), 
        new SurveyQuestion( 'q_concern', { en: 'concern' }, { en: 'If you faced an issue, did someone at the facility listen to your concern?' }),
        new SurveyQuestion( 'q_payment', { en: 'payment' }, { en: 'How did you pay for the services?' }),
        new SurveyQuestion( 'q_overall', { en: 'overall' }, { en: 'Overall, how satisfied are you with your visit to this facility?' }),
        new SurveyQuestion( 'q_best', { en: 'best' }, { en: 'Which area satisfied you the most?' }),
        new SurveyQuestion( 'q_worst', { en: 'worst'}, { en: 'Which area did not satisfy you the most?' }),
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
    ]);
}

module.exports = {
    AuditModule,
    PatientModule,
    WebSurveyModule
}

module.exports = {AuditModule, PatientModule, WebSurveyModule};
