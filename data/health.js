class Facility{
    constructor(name, location, services){
        this.name = name;
        this.location = location;
        this.services = services;
    }
}

class Service{
    constructor(name, details){
        this.name = name;
        this.details = details;
    }
}

class Report{
    constructor(time, type, findings, generatedBy){
        this.time = time;
        this.type = type;
        this.findings = findings;
        this.generatedBy = generatedBy;
    }
}