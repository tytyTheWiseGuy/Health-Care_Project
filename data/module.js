class Module{
    constructor(ID, moduleType){
        this.ID = ID;
        this.moduleType = moduleType;
    }
}

class AuditModule extends Module{
    constructor(ID, moduleType){
        super(ID, moduleType);
    }
}

class PatientModule extends Module{
    constructor(ID, moduleType){
        super(ID, moduleType);
    }
}

class WebSurveyModule extends Module{
    constructor(ID, moduleType){
        super(ID, moduleType);
    }
}