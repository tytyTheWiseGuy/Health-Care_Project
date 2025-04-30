class ReportModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all reports
    getAll() {
      try {
        const query = 'SELECT * FROM Report ORDER BY ID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving reports:', error);
        throw error;
      }
    }
  
    // read... get report by id
    getById(id) {
      try {
        const query = 'SELECT * FROM Report WHERE ID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(id);
      } catch (error) {
        console.error('Error retrieving report:', error);
        throw error;
      }
    }
  
    // create... add a new report
    create(timeGenerated, reportType, findings, graphData, generatedBy, healthServiceId) {
      try {
        const query = `INSERT INTO Report (
          timeGenerated,
          reportType,
          findings,
          graphData,
          generatedBy,
          healthServiceId
        ) VALUES (?, ?, ?, ?, ?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(
          timeGenerated,
          reportType,
          findings,
          graphData,
          generatedBy,
          healthServiceId
        );
        return {
          id: info.lastInsertRowid,
          timeGenerated,
          reportType,
          findings,
          graphData,
          generatedBy,
          healthServiceId
        };
      } catch (error) {
        console.error('Error creating report:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a report
    update(id, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(id);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE Report SET ${setClause} WHERE ID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, id);
  
        return this.getById(id);
      } catch (error) {
        console.error('Error updating report:', error);
        throw error;
      }
    }
  
    // delete... remove a report
    delete(id) {
      try {
        const query = 'DELETE FROM Report WHERE ID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(id);
        return true;
      } catch (error) {
        console.error('Error deleting report:', error);
        throw error;
      }
    }
  }
  
  module.exports = Report;
  