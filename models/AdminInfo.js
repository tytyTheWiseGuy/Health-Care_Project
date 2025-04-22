class AdminInfoModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all admin records
    getAll() {
      try {
        const query = 'SELECT * FROM AdminInfo ORDER BY adminId DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving admin info:', error);
        throw error;
      }
    }
  
    // read... get admin record by id
    getById(adminId) {
      try {
        const query = 'SELECT * FROM AdminInfo WHERE adminId = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(adminId);
      } catch (error) {
        console.error('Error retrieving admin info:', error);
        throw error;
      }
    }
  
    // create... add a new admin record
    create(facilityAffiliation, affiliation) {
      try {
        const query = `INSERT INTO AdminInfo (
          facilityAffiliation,
          affiliation
        ) VALUES (?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(facilityAffiliation, affiliation);
        return {
          id: info.lastInsertRowid,
          facilityAffiliation,
          affiliation
        };
      } catch (error) {
        console.error('Error creating admin info:', error);
        throw error;
      }
    }
  
    // update... update individual fields of an admin record
    update(adminId, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(adminId);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE AdminInfo SET ${setClause} WHERE adminId = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, adminId);
  
        return this.getById(adminId);
      } catch (error) {
        console.error('Error updating admin info:', error);
        throw error;
      }
    }
  
    // delete... remove an admin record
    delete(adminId) {
      try {
        const query = 'DELETE FROM AdminInfo WHERE adminId = ?';
        const stmt = this.db.prepare(query);
        stmt.run(adminId);
        return true;
      } catch (error) {
        console.error('Error deleting admin info:', error);
        throw error;
      }
    }
  }
  
  module.exports = AdminInfo;
  