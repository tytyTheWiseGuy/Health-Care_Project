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