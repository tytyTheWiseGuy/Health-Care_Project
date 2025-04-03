class Survey{
    constructor(name, memo, uploadedBy, moderatedBy, uploadedDate, moderatedDate, moderationStatus, moderationComment, moduleType){
        this.name = name;
        this.memo = memo;
        this.uploadedBy = uploadedBy;
        this.moderatedBy = moderatedBy;
        this.uploadedDate = uploadedDate;
        this.moderatedDate = moderatedDate;
        this.moderationStatus = moderationStatus;
        this.moderationComment = moderationComment;
        this.moduleType = moduleType;
    }
}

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