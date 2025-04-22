class HealthServiceModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all services
    getAll() {
      try {
        const query = 'SELECT * FROM HealthService ORDER BY ID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving health services:', error);
        throw error;
      }
    }
  
    // read... get service by id
    getById(id) {
      try {
        const query = 'SELECT * FROM HealthService WHERE ID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(id);
      } catch (error) {
        console.error('Error retrieving health service:', error);
        throw error;
      }
    }
  
    // create... add a new service
    create(name, description) {
      try {
        const query = `INSERT INTO HealthService (
          name,
          description
        ) VALUES (?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(name, description);
        return {
          id: info.lastInsertRowid,
          name,
          description
        };
      } catch (error) {
        console.error('Error creating health service:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a service
    update(id, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(id);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE HealthService SET ${setClause} WHERE ID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, id);
  
        return this.getById(id);
      } catch (error) {
        console.error('Error updating health service:', error);
        throw error;
      }
    }
  
    // delete... remove a service
    delete(id) {
      try {
        const query = 'DELETE FROM HealthService WHERE ID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(id);
        return true;
      } catch (error) {
        console.error('Error deleting health service:', error);
        throw error;
      }
    }
  }
  
  module.exports = HealthService;
  