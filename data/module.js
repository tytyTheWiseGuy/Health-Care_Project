class Module{
    constructor(moduleType){
        this.moduleType = moduleType;
    }
}

class AuditModule extends Module{
    constructor(){
        super('Audit-obtained Information');
    }
}

class PatientModule extends Module{
    constructor(){
        super('Patient Survey Information');
    }
}

class WebSurveyModule extends Module{
    constructor(){
        super('Web Survey Information');
    }
}