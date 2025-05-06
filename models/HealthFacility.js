class HealthFacilityModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all facilities
    getAll() {
      try {
        const query = 'SELECT * FROM HealthFacility ORDER BY ID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving health facilities:', error);
        throw error;
      }
    }
  
    // read... get facility by id
    getById(id) {
      try {
        const query = 'SELECT * FROM HealthFacility WHERE ID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(id);
      } catch (error) {
        console.error('Error retrieving health facility:', error);
        throw error;
      }
    }
  
    // create... add a new facility
    create(name, location) {
      try {
        const query = `INSERT INTO HealthFacility (
          name,
          location
        ) VALUES (?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(name, location);
        return {
          id: info.lastInsertRowid,
          name,
          location
        };
      } catch (error) {
        console.error('Error creating health facility:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a facility
    update(id, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(id);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE HealthFacility SET ${setClause} WHERE ID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, id);
  
        return this.getById(id);
      } catch (error) {
        console.error('Error updating health facility:', error);
        throw error;
      }
    }
  
    // delete... remove a facility
    delete(id) {
      try {
        const query = 'DELETE FROM HealthFacility WHERE ID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(id);
        return true;
      } catch (error) {
        console.error('Error deleting health facility:', error);
        throw error;
      }
    }
  }
  
  module.exports = HealthFacilityModel;
  