class PatientInfoModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all patient records
    getAll() {
      try {
        const query = 'SELECT * FROM PatientInfo ORDER BY patientId DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving patient info:', error);
        throw error;
      }
    }
  
    // read... get patient record by id
    getById(patientId) {
      try {
        const query = 'SELECT * FROM PatientInfo WHERE patientId = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(patientId);
      } catch (error) {
        console.error('Error retrieving patient info:', error);
        throw error;
      }
    }
  
    // create... add a new patient record
    create(medicalHistory, insuranceInfo) {
      try {
        const query = `INSERT INTO PatientInfo (
          medicalHistory,
          insuranceInfo
        ) VALUES (?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(medicalHistory, insuranceInfo);
        return {
          id: info.lastInsertRowid,
          medicalHistory,
          insuranceInfo
        };
      } catch (error) {
        console.error('Error creating patient info:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a patient record
    update(patientId, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(patientId);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE PatientInfo SET ${setClause} WHERE patientId = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, patientId);
  
        return this.getById(patientId);
      } catch (error) {
        console.error('Error updating patient info:', error);
        throw error;
      }
    }
  
    // delete... remove a patient record
    delete(patientId) {
      try {
        const query = 'DELETE FROM PatientInfo WHERE patientId = ?';
        const stmt = this.db.prepare(query);
        stmt.run(patientId);
        return true;
      } catch (error) {
        console.error('Error deleting patient info:', error);
        throw error;
      }
    }
  }
  
  module.exports = PatientInfo;
  