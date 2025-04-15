class SurveyModel {
    constructor(db) {
        this.db = db;
    }

    // read... get all surveys
    getAll() {
        try {
            const query = 'SELECT * FROM Survey ORDER BY ID DESC';
            const stmt = this.db.prepare(query);
            return stmt.all();
        } catch (error) {
            console.error('Error retrieving surveys:', error);
            throw error;
        }
    }

    // read... get survey by id
    getById(id) {
        try {
            const query = 'SELECT * FROM Survey WHERE ID = ?';
            const stmt = this.db.prepare(query);
            return stmt.get(id);
        } catch (error) {
            console.error('Error retrieving survey:', error);
            throw error;
        }
    }

    // create... add a new survey
    create(name, memo, uploadedBy, moderatedBy, uploadDate, moderatedDate, 
           moderationStatus, moderationComment, moduleType, 
           question1Response, question2Response, question3Response,
           auditID, patientID, webID) {
        try {
            const query = `INSERT INTO Survey (
                Name, memo, uploadedBy, moderatedBy, uploadDate,
                moderatedDate, moderationStatus, moderationComment,
                moduleType, question1Response, question2Response,
                question3Response, auditID, patientID, webID
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
            
            const stmt = this.db.prepare(query);
            const info = stmt.run(
                name, memo, uploadedBy, moderatedBy, uploadDate,
                moderatedDate, moderationStatus, moderationComment,
                moduleType, question1Response, question2Response,
                question3Response, auditID, patientID, webID
            );

            return {
                id: info.lastInsertRowid,
                Name: name,
                memo,
                uploadedBy,
                moderatedBy,
                uploadDate,
                moderatedDate,
                moderationStatus,
                moderationComment,
                moduleType,
                question1Response,
                question2Response,
                question3Response,
                auditID,
                patientID,
                webID
            };
        } catch (error) {
            console.error('Error creating survey:', error);
            throw error;
        }
    }

     // update... update individual parts of a survey without reinputting everything
     update(id, fields) {
        try {
            const keys = Object.keys(fields);
            if (keys.length === 0) {
                //return the current id
                return this.getById(id);
            }

            const setClause = keys.map(key => `${key} = ?`).join(', ');
            const values = keys.map(key => fields[key]);

            const query = `UPDATE Survey SET ${setClause} WHERE ID = ?`;
            const stmt = this.db.prepare(query);
            stmt.run(...values, id);

            return this.getById(id);
        } catch (error) {
            console.error('Error updating survey:', error);
            throw error;
        }
    }

    // delete ... Remove a survey
    delete(id) {
        try {
            const query = 'DELETE FROM Survey WHERE ID = ?';
            const stmt = this.db.prepare(query);
            stmt.run(id);
            return true;
        } catch (error) {
            console.error('Error deleting survey:', error);
            throw error;
        }
    }

    findByUploader(userId) {
        try {
            const query = 'SELECT * FROM Survey WHERE uploadedBy = ?';
            const stmt = this.db.prepare(query);
            return stmt.all(userId);
        } catch (error) {
            console.error('Error finding surveys by uploader:', error);
            throw error;
        }
    }

    findAll() {
        try {
            const query = 'SELECT * FROM Survey';
            const stmt = this.db.prepare(query);
            return stmt.all();
        } catch (error) {
            console.error('Error finding surveys by uploader:', error);
            throw error;
        }
    }

    findByModerator(userId) {
        try {
            const query = 'SELECT * FROM Survey WHERE moderatedBy = ?';
            const stmt = this.db.prepare(query);
            return stmt.all(userId);
        } catch (error) {
            console.error('Error finding surveys by moderator:', error);
            throw error;
        }
    }

    findByStatus(status) {
        try {
            const query = 'SELECT * FROM Survey WHERE moderationStatus = ?';
            const stmt = this.db.prepare(query);
            return stmt.all(status);
        } catch (error) {
            console.error('Error finding surveys by status:', error);
            throw error;
        }
    }
}

module.exports = SurveyModel;