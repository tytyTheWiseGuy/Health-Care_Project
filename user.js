class UserAccount{
    constructor(username, email, phone, password){
        this.username = username;
        this.email = email;
        this.phone = phone;
        this.password = password;
    }
}

class Citizen extends UserAccount{
    constructor(username, email, phone, password, name, dateOfBirth){
        super(username, email, phone, password);
        this.name = name;
        this.dateOfBirth = dateOfBirth;
    }
}
