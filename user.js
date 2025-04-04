class UserAccount{
    constructor(username, email, phone, password, region){
        this.username = username;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.region = region;
    }
}

class Citizen extends UserAccount{
    constructor(username, email, phone, password, region, name, dateOfBirth){
        super(username, email, phone, password, region);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
    }
}

class Patient extends UserAccount{
    constructor(username, email, phone, password, region, name, dateOfBirth, insProv, healthProv){
        super(username, email, phone, password, region);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
        this.insProv = insProv;
        this.healthProv = healthProv;
    }
}

class Admin extends UserAccount{
    constructor(username, email, phone, password, region, name, dateOfBirth, patientResponse, surveyData, affiliation, rating){
        super(username, email, phone, password, region);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
        this.patientResponse = patientResponse;
        this.surveyData = surveyData;
        this.affiliation = affiliation;
        this.rating = rating;
    }
}
