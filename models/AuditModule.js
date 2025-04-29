class AuditModuleModel {
    constructor(db) {
        this.db = db;
    }

    // read... get all audit modules
    getAll() {
        try {
            const query = 'SELECT * FROM AuditModule ORDER BY ID DESC';
            const stmt = this.db.prepare(query);
            return stmt.all();
        } catch (error) {
            console.error('Error retrieving audit modules:', error);
            throw error;
        }
    }

    // read... get audit module by id
    getById(id) {
        try {
            const query = 'SELECT * FROM AuditModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            return stmt.get(id);
        } catch (error) {
            console.error('Error retrieving audit module:', error);
            throw error;
        }
    }

    // create... add a new audit module record
    create(moduleType, question1Response, question2Response, question3Response) {
        try {
            const query = `INSERT INTO AuditModule (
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
            console.error('Error creating audit module record:', error);
            throw error;
        }
    }

    // update... update individual parts of an audit module
    update(id, fields) {
        try {
            const keys = Object.keys(fields);
            if (keys.length === 0) {
                //return the current record.
                return this.getById(id);
            }

            const setClause = keys.map(key => `${key} = ?`).join(', ');
            const values = keys.map(key => fields[key]);

            const query = `UPDATE AuditModule SET ${setClause} WHERE ID = ?`;
            const stmt = this.db.prepare(query);
            stmt.run(...values, id);

            // eturn the updated record.
            return this.getById(id);
        } catch (error) {
            console.error('Error updating audit module record:', error);
            throw error;
        }
    }

    // delete... remove an audit module record
    delete(id) {
        try {
            const query = 'DELETE FROM AuditModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            stmt.run(id);
            return true;
        } catch (error) {
            console.error('Error deleting audit module record:', error);
            throw error;
        }
    }
}

module.exports = AuditModule;