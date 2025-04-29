class WebSurveyModuleModel {
    constructor(db) {
      this.db = db;
    }
  
    // read... get all modules
    getAll() {
      try {
        const query = 'SELECT * FROM WebSurveyModule ORDER BY ID DESC';
        const stmt = this.db.prepare(query);
        return stmt.all();
      } catch (error) {
        console.error('Error retrieving web survey modules:', error);
        throw error;
      }
    }
  
    // read... get module by id
    getById(id) {
      try {
        const query = 'SELECT * FROM WebSurveyModule WHERE ID = ?';
        const stmt = this.db.prepare(query);
        return stmt.get(id);
      } catch (error) {
        console.error('Error retrieving web survey module:', error);
        throw error;
      }
    }
  
    // create... add a new module
    create(moduleType, question1Response, question2Response, question3Response) {
      try {
        const query = `INSERT INTO WebSurveyModule (
          moduleType,
          question1Response,
          question2Response,
          question3Response
        ) VALUES (?, ?, ?, ?)`;
        const stmt = this.db.prepare(query);
        const info = stmt.run(
          moduleType,
          question1Response,
          question2Response,
          question3Response
        );
        return {
          id: info.lastInsertRowid,
          moduleType,
          question1Response,
          question2Response,
          question3Response
        };
      } catch (error) {
        console.error('Error creating web survey module:', error);
        throw error;
      }
    }
  
    // update... update individual fields of a module
    update(id, fields) {
      try {
        const keys = Object.keys(fields);
        if (keys.length === 0) {
          return this.getById(id);
        }
  
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const values = keys.map(key => fields[key]);
  
        const query = `UPDATE WebSurveyModule SET ${setClause} WHERE ID = ?`;
        const stmt = this.db.prepare(query);
        stmt.run(...values, id);
  
        return this.getById(id);
      } catch (error) {
        console.error('Error updating web survey module:', error);
        throw error;
      }
    }
  
    // delete... remove a module
    delete(id) {
      try {
        const query = 'DELETE FROM WebSurveyModule WHERE ID = ?';
        const stmt = this.db.prepare(query);
        stmt.run(id);
        return true;
      } catch (error) {
        console.error('Error deleting web survey module:', error);
        throw error;
      }
    }
  }
  
  module.exports = WebSurveyModule;
  class WebSurveyModule {
    constructor(db) {
        this.db = db;
    }

    // read... get all web survey modules
    getAll() {
        try {
            const query = 'SELECT * FROM WebSurveyModule ORDER BY ID DESC';
            const stmt = this.db.prepare(query);
            return stmt.all();
        } catch (error) {
            console.error('Error retrieving web survey modules:', error);
            throw error;
        }
    }

    // read... get web survey module by id
    getById(id) {
        try {
            const query = 'SELECT * FROM WebSurveyModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            return stmt.get(id);
        } catch (error) {
            console.error('Error retrieving web survey module:', error);
            throw error;
        }
    }

    // create... add a new web survey module record
    create(moduleType, question1Response, question2Response, question3Response) {
        try {
            const query = `INSERT INTO WebSurveyModule (
                moduleType, question1Response, question2Response, question3Response
            ) VALUES (?, ?, ?, ?)`;
            
            const stmt = this.db.prepare(query);
            const info = stmt.run(moduleType, question1Response, question2Response, question3Response);
            
            return {
                id: info.lastInsertRowid,
                moduleType,
                question1Response,
                question2Response,
                question3Response
            };
        } catch (error) {
            console.error('Error creating web survey module record:', error);
            throw error;
        }
    }

    // update... update individual parts
    update(id, fields) {
        try {
            const keys = Object.keys(fields);
            if (keys.length === 0) {
                return this.getById(id);
            }

            const setClause = keys.map(key => `${key} = ?`).join(', ');
            const values = keys.map(key => fields[key]);

            const query = `UPDATE WebSurveyModule SET ${setClause} WHERE ID = ?`;
            const stmt = this.db.prepare(query);
            stmt.run(...values, id);

            return this.getById(id);
        } catch (error) {
            console.error('Error updating web survey module record:', error);
            throw error;
        }
    }

    // delete... remove web survey module 
    delete(id) {
        try {
            const query = 'DELETE FROM WebSurveyModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            stmt.run(id);
            return true;
        } catch (error) {
            console.error('Error deleting web survey module record:', error);
            throw error;
        }
    }
}

module.exports = PatientModule;
