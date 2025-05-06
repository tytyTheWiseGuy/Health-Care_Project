class UserAccountModel {
  constructor(db) {
    this.db = db;

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS UserAccount (
        ID              INTEGER PRIMARY KEY,
        dateCreated     DATETIME NOT NULL,
        userName        TEXT NOT NULL,
        email           TEXT UNIQUE NOT NULL,
        region          TEXT NOT NULL,
        phoneNumber     TEXT UNIQUE NOT NULL,
        auth            TEXT NOT NULL,
        dateOfBirth     DATE NOT NULL,
        userType        TEXT NOT NULL,
        adminId         INT,
        patientId       INT,
        FOREIGN KEY (adminId) REFERENCES adminInfo(adminId),
        FOREIGN KEY (patientId) REFERENCES patientInfo(patientId)
      );
    `);
  }

  create(
    dateCreated,
    userName,
    email,
    region,
    phoneNumber,
    auth,
    dateOfBirth,
    userType,
    adminId = null,
    patientId = null
  ) {
    const stmt = this.db.prepare(`
      INSERT INTO UserAccount (
        dateCreated, userName, email, region, phoneNumber, auth, dateOfBirth, userType, adminId, patientId
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      dateCreated, userName, email, region, phoneNumber, auth, dateOfBirth, userType, adminId, patientId
    );
  }

  findByPhone(phoneNumber) {
    const stmt = this.db.prepare(`SELECT * FROM UserAccount WHERE phoneNumber = ?`);
    return stmt.get(phoneNumber);
  }

  findByPhoneAndType(phoneNumber, userType) {
    const stmt = this.db.prepare(`SELECT * FROM UserAccount WHERE phoneNumber = ? AND userType = ?`);
    return stmt.get(phoneNumber, userType);
  }
}

module.exports = UserAccountModel;
