class UserAccountModel {
  constructor(db) {
    this.db = db;

    // Create the table if it doesn't exist
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS UserAccount (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        accountType TEXT NOT NULL
      );
    `);
  }

  create(phone, password, accountType) {
    const stmt = this.db.prepare(`
      INSERT INTO UserAccount (phone, password, accountType)
      VALUES (?, ?, ?)
    `);
    return stmt.run(phone, password, accountType);
  }

  findByPhone(phone) {
    const stmt = this.db.prepare(`SELECT * FROM UserAccount WHERE phoneNumber = ?`);
    return stmt.get(phone);
  }
  
  findByPhoneAndType(phone, accountType) {
    const stmt = this.db.prepare(`SELECT * FROM UserAccount WHERE phoneNumber = ? AND userType = ?`);
    return stmt.get(phone, accountType);
  }
  
}

module.exports = UserAccountModel;
