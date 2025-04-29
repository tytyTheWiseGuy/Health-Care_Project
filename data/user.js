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
    constructor(username, email, phone, password, region, name, dateOfBirth, insProvider, healthProvider){
        super(username, email, phone, password, region);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
        this.insProvider = insProvider;
        this.healthProvider = healthProvider;
    }
}

class Admin extends UserAccount{
    constructor(username, email, phone, password, region, name, dateOfBirth, affiliation){
        super(username, email, phone, password, region);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
        this.affiliation = affiliation;
    }
}
