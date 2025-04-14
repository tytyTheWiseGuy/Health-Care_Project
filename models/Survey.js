class SurveyModel {
    constructor(db) {
        this.db = db;
    }

    // READ - Get all surveys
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

    // READ - Get one survey by ID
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

    // CREATE - Add a new survey
    create(data) {
        try {
            const requiredFields = [
                'Name', 'memo', 'uploadedBy', 'moderatedBy', 'uploadDate',
                'moderatedDate', 'moderationStatus', 'moderationComment',
                'moduleType', 'question1Response', 'question2Response',
                'question3Response', 'auditID', 'patientID', 'webID'
            ];

            for (const field of requiredFields) {
                if (!(field in data)) {
                    throw new Error(`Missing required field: ${field}`);
                }
            }

            const columns = Object.keys(data).join(', ');
            const placeholders = Object.keys(data).map(() => '?').join(', ');
            const values = Object.values(data);

            const query = `INSERT INTO Survey (${columns}) VALUES (${placeholders})`;
            const stmt = this.db.prepare(query);
            const info = stmt.run(...values);

            return {
                id: info.lastInsertRowid,
                ...data
            };
        } catch (error) {
            console.error('Error creating survey:', error);
            throw error;
        }
    }

    // UPDATE - Modify an existing survey
    update(id, data) {
        try {
            const setClause = Object.keys(data)
                .map(key => `${key} = ?`)
                .join(', ');
            const values = [...Object.values(data), id];

            const query = `UPDATE Survey SET ${setClause} WHERE ID = ?`;
            const stmt = this.db.prepare(query);
            stmt.run(...values);

            return this.getById(id);
        } catch (error) {
            console.error('Error updating survey:', error);
            throw error;
        }
    }

    // DELETE - Remove a survey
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