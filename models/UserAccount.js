class UserAccountModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all user accounts
    getAll() {
      try {
        const query = 'SELECT * FROM UserAccount ORDER BY ID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving user accounts:', error);
        throw error;
      }
    }
  
    // read... get user account by id
    getById(id) {
      try {
        const query = 'SELECT * FROM UserAccount WHERE ID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(id);
      } catch (error) {
        console.error('Error retrieving user account:', error);
        throw error;
      }
    }
  
    // create... add a new user account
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
      try {
        const query = `INSERT INTO UserAccount (
          dateCreated,
          userName,
          email,
          region,
          phoneNumber,
          auth,
          dateOfBirth,
          userType,
          adminId,
          patientId
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  
        const stmt = this.db.prepare(query);
        const info = stmt.run(
          dateCreated,
          userName,
          email,
          region,
          phoneNumber,
          auth,
          dateOfBirth,
          userType,
          adminId,
          patientId
        );
  
        return {
          id: info.lastInsertRowid,
          dateCreated,
          userName,
          email,
          region,
          phoneNumber,
          auth,
          dateOfBirth,
          userType,
          adminId,
          patientId
        };
      } catch (error) {
        console.error('Error creating user account:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a user account
    update(id, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(id);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE UserAccount SET ${setClause} WHERE ID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, id);
  
        return this.getById(id);
      } catch (error) {
        console.error('Error updating user account:', error);
        throw error;
      }
    }
  
    // delete... remove a user account
    delete(id) {
      try {
        const query = 'DELETE FROM UserAccount WHERE ID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(id);
        return true;
      } catch (error) {
        console.error('Error deleting user account:', error);
        throw error;
      }
    }
  }
  
  module.exports = UserAccount;
  