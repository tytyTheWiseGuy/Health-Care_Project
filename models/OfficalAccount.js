class OfficialAccountModel {
    constructor(db) {
        this.db = db;

        this.db.exec(`
            CREATE TABLE IF NOT EXISTS OfficialAccount (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                phone TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                accountType TEXT NOT NULL
            );
        `);
    }

    create(phone, password, accountType) {
        const stmt = this.db.prepare(`
            INSERT INTO OfficialAccount (phone, password, accountType)
            VALUES (?, ?, ?)
        `);
        return stmt.run(phone, password, accountType);
    }

    findByPhone(phone) {
        const stmt = this.db.prepare(`
            SELECT * FROM OfficialAccount WHERE phone = ?
        `);
        return stmt.get(phone);
    }

    getAll() {
        const stmt = this.db.prepare(`SELECT * FROM OfficialAccount`);
        return stmt.all();
    }
}

module.exports = OfficialAccountModel;
