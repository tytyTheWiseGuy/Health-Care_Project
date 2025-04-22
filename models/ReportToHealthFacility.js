class ReportToHealthFacilityModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all mappings
    getAll() {
      try {
        const query = 'SELECT * FROM ReportToHealthFacility ORDER BY reportId DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving report‑to‑facility mappings:', error);
        throw error;
      }
    }
  
    // read... get a mapping by reportId
    getById(reportId) {
      try {
        const query = 'SELECT * FROM ReportToHealthFacility WHERE reportId = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(reportId);
      } catch (error) {
        console.error('Error retrieving report‑to‑facility mapping:', error);
        throw error;
      }
    }
  
    // create... link a report to a facility
    create(healthFacilityId) {
      try {
        const query = `INSERT INTO ReportToHealthFacility (
          healthFacilityId
        ) VALUES (?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(healthFacilityId);
        return {
          id: info.lastInsertRowid,
          healthFacilityId
        };
      } catch (error) {
        console.error('Error creating report‑to‑facility mapping:', error);
        throw error;
      }
    }
  
    // update... change the facility linked to a report
    update(reportId, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(reportId);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE ReportToHealthFacility SET ${setClause} WHERE reportId = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, reportId);
  
        return this.getById(reportId);
      } catch (error) {
        console.error('Error updating report‑to‑facility mapping:', error);
        throw error;
      }
    }
  
    // delete... remove a report‑to‑facility link
    delete(reportId) {
      try {
        const query = 'DELETE FROM ReportToHealthFacility WHERE reportId = ?';
        const stmt = this.db.prepare(query);
        stmt.run(reportId);
        return true;
      } catch (error) {
        console.error('Error deleting report‑to‑facility mapping:', error);
        throw error;
      }
    }
  }
  
  module.exports = ReportToHealthFacility;
  