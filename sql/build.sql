create table Survey (
    ID                  INT PRIMARY KEY,
    Name                TEXT NOT NULL,
    memo                TEXT NOT NULL,
    uploadedBy          INT NOT NULL,
    moderatedBy         INT NOT NULL,
    uploadDate          DATE NOT NULL,
    moderatedDate       TEXT NOT NULL,
    moderationStatus    TEXT NOT NULL,
    moderationComment   TEXT NOT NULL,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL,

    auditID             INT NOT NULL,
    patientID           INT NOT NULL,
    webID               INT NOT NULL,
    
    FOREIGN KEY (uploadedBy) REFERENCES UserAccount(ID),
    FOREIGN KEY (moderatedBy) REFERENCES UserAccount(ID),
    FOREIGN KEY (auditID) REFERENCES AuditModule(ID),
    FOREIGN KEY (patientID) REFERENCES PatientModule(ID),
    FOREIGN KEY (webID) REFERENCES WebSurveyModule(ID)
);

create table AuditModule (
    ID                  INT PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL
);

create table PatientModule (
    ID                  INT PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL
);

create table WebSurveyModule (
    ID                  INT PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL
);

create table UserAccount (
    ID              INT PRIMARY KEY,
    dateCreated     DATETIME NOT NULL,
    userName        TEXT NOT NULL,
    email           TEXT UNIQUE NOT NULL,
    region          TEXT NOT NULL,
    phoneNumber     TEXT UNIQUE NOT NULL,
    auth            TEXT NOT NULL,
    dateOfBirth     DATE NOT NULL,
    userType        TEXT NOT NULL,
    adminId         INT NULL,
    patientId       INT NULL,
    FOREIGN KEY (adminId) REFERENCES adminInfo(adminId),
    FOREIGN KEY (patientId) REFERENCES patientInfo(patientId)
);

create table adminInfo (
    adminId              INT PRIMARY KEY,
    facilityAffiliation  INT NOT NULL,
    affiliation          TEXT NOT NULL,
    FOREIGN KEY (facilityAffiliation) REFERENCES HealthFacility(ID)
);

create table patientInfo (
    patientId       INT PRIMARY KEY,
    medicalHistory  TEXT NOT NULL,
    insuranceInfo   TEXT NOT NULL
);

create table Report (
    ID             INT PRIMARY KEY,
    timeGenerated  DATETIME NOT NULL,
    reportType     TEXT NOT NULL,
    findings       TEXT NOT NULL,
    graphData      TEXT NOT NULL,
    generatedBy    INT NOT NULL,
    healthServiceId INT NOT NULL,
    FOREIGN KEY (generatedBy) REFERENCES UserAccount(ID),
    FOREIGN KEY (healthServiceId) REFERENCES HealthService(ID)
);

create table ReportToHealthFacility (
    reportId          INT PRIMARY KEY,
    healthFacilityId  INT NOT NULL,
    FOREIGN KEY (healthFacilityId) REFERENCES HealthFacility(ID)
);

create table HealthFacility (
    ID        INT PRIMARY KEY,
    name      TEXT NOT NULL,
    location  TEXT NOT NULL
);

create table HealthService (
    ID          INT PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT NOT NULL
);

create table HealthFacilityToHealthService (
    HealthFacilityID  INT PRIMARY KEY,
    HealthServiceID   INT NOT NULL,
    FOREIGN KEY (HealthServiceID) REFERENCES HealthService(ID)
);
