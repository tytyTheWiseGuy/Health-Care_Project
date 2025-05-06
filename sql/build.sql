create table Survey (
    ID                  INTEGER PRIMARY KEY,
    Name                TEXT NOT NULL,
    memo                TEXT NOT NULL,
    uploadDate          DATE NOT NULL,
    moderatedDate       DATE,
    moderationStatus    TEXT NOT NULL,
    moderationComment   TEXT,
    moduleType          TEXT,

    uploadedBy          INT,
    moderatedBy         INT,

    auditID             INT,
    patientID           INT,
    webID               INT,

    q_lang INT,
    q_confirmation INT,
    q_codeknowledge INT,
    q_faccode INT,
    q_age INT,
    q_sex INT,
    q_pregnant INT,
    q_service INT,
    
    FOREIGN KEY (uploadedBy) REFERENCES UserAccount(ID),
    FOREIGN KEY (moderatedBy) REFERENCES UserAccount(ID),
    FOREIGN KEY (auditID) REFERENCES AuditModule(ID),
    FOREIGN KEY (patientID) REFERENCES PatientModule(ID),
    FOREIGN KEY (webID) REFERENCES WebSurveyModule(ID)

    -- FOREIGN KEY (q_faccode) REFERENCES HealthFacility(ID)
);

create table AuditModule (
    ID                  INTEGER PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL
);

create table PatientModule (
    ID                  INTEGER PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    q_consent   INTEGER,
    q_need   INTEGER,
    q_whynot   INTEGER,
    q_time   INTEGER,
    q_vitals   INTEGER,
    q_vitalstime   INTEGER,
    q_postvitals   INTEGER,
    q_comfort   INTEGER,
    q_condition   INTEGER,
    q_tests   INTEGER,
    q_testreason   INTEGER,
    q_medicine   INTEGER,
    q_medicinereasons   INTEGER,
    q_inform   INTEGER,
    q_privacy   INTEGER,
    q_cleanliness   INTEGER,
    q_respect   INTEGER,
    q_concern   INTEGER,
    q_payment   INTEGER,
    q_overall   INTEGER,
    q_best   INTEGER,
    q_worst   INTEGER
);

create table WebSurveyModule (
    ID                  INTEGER PRIMARY KEY,
    moduleType          TEXT NOT NULL,

    question1Response   INT NOT NULL,
    question2Response   INT NOT NULL,
    question3Response   INT NOT NULL
);

create table UserAccount (
    ID              INTEGER PRIMARY KEY,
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
    adminId              INTEGER PRIMARY KEY,
    facilityAffiliation  INT NOT NULL,
    affiliation          TEXT NOT NULL,
    FOREIGN KEY (facilityAffiliation) REFERENCES HealthFacility(ID)
);

create table patientInfo (
    patientId       INTEGER PRIMARY KEY,
    medicalHistory  TEXT NOT NULL,
    insuranceInfo   TEXT NOT NULL
);

create table Report (
    ID             INTEGER PRIMARY KEY,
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
    reportId          INTEGER PRIMARY KEY,
    healthFacilityId  INT NOT NULL,
    FOREIGN KEY (healthFacilityId) REFERENCES HealthFacility(ID)
);

create table HealthFacility (
    ID                  INTEGER PRIMARY KEY,
    FacilityNumber      TEXT NOT NULL,
    FacilityName        TEXT NOT NULL,
    Latitude            TEXT, -- NOT NULL,
    Longitude           TEXT, -- NOT NULL,
    CommonName          TEXT, -- NOT NULL,   -- Removed constraints to make Dan's facility_insert.sql not throw errors
    Region              TEXT NOT NULL,
    District            TEXT NOT NULL,
    Council             TEXT NOT NULL,
    Ward                TEXT, -- NOT NULL,
    Village             TEXT, -- NOT NULL,
    Street              TEXT,
    PhysicalAddress     TEXT,
    FacilityType        TEXT, -- NOT NULL,
    FacilityTypeCategory    TEXT, -- NOT NULL,
    OperatingStatus     TEXT NOT NULL,
    Ownership           TEXT NOT NULL,
    DateOpened          TEXT,
    OfficialPhoneNumber     TEXT,
    MTUHA               TEXT,
    CTC_ID              TEXT,
    msd_id              TEXT,
    PostalAddress       TEXT,
    OfficialEmail       TEXT,
    Website             TEXT
);

create table HealthService (
    ID          INTEGER PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT NOT NULL
);

create table HealthFacilityToHealthService (
    HealthFacilityID  INTEGER PRIMARY KEY,
    HealthServiceID   INTEGER NOT NULL,
    FOREIGN KEY (HealthServiceID) REFERENCES HealthService(ID)
);
