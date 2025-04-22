class HealthFacilityToHealthServiceModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all mappings
    getAll() {
      try {
        const query = 'SELECT * FROM HealthFacilityToHealthService ORDER BY HealthFacilityID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving facility‑to‑service mappings:', error);
        throw error;
      }
    }
  
    // read... get a mapping by facility ID
    getById(healthFacilityId) {
      try {
        const query = 'SELECT * FROM HealthFacilityToHealthService WHERE HealthFacilityID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(healthFacilityId);
      } catch (error) {
        console.error('Error retrieving facility‑to‑service mapping:', error);
        throw error;
      }
    }
  
    // create... link a facility to a service
    create(healthFacilityId, healthServiceId) {
      try {
        const query = `INSERT INTO HealthFacilityToHealthService (
          HealthFacilityID,
          HealthServiceID
        ) VALUES (?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(healthFacilityId, healthServiceId);
        return {
          id: info.lastInsertRowid,
          healthFacilityId,
          healthServiceId
        };
      } catch (error) {
        console.error('Error creating facility‑to‑service mapping:', error);
        throw error;
      }
    }
  
    // update... change the service linked to a facility
    update(healthFacilityId, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(healthFacilityId);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE HealthFacilityToHealthService SET ${setClause} WHERE HealthFacilityID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, healthFacilityId);
  
        return this.getById(healthFacilityId);
      } catch (error) {
        console.error('Error updating facility‑to‑service mapping:', error);
        throw error;
      }
    }
  
    // delete... remove a facility‑to‑service link
    delete(healthFacilityId) {
      try {
        const query = 'DELETE FROM HealthFacilityToHealthService WHERE HealthFacilityID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(healthFacilityId);
        return true;
      } catch (error) {
        console.error('Error deleting facility‑to‑service mapping:', error);
        throw error;
      }
    }
  }
  
  module.exports = HealthFacilityToHealthService;
  