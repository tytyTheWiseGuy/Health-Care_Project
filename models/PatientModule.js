class PatientModuleModel {
    constructor(db) {
        this.db = db;
    }

    // read... get all patient modules
    getAll() {
        try {
            const query = 'SELECT * FROM PatientModule ORDER BY ID DESC';
            const stmt = this.db.prepare(query);
            return stmt.all();
        } catch (error) {
            console.error('Error retrieving patient modules:', error);
            throw error;
        }
    }

    // read... get patient module by id
    getById(id) {
        try {
            const query = 'SELECT * FROM PatientModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            return stmt.get(id);
        } catch (error) {
            console.error('Error retrieving patient module:', error);
            throw error;
        }
    }

    // Create from a patient module object
    create(survey) {
        const id = this.createMan(survey.moduleType,
            survey.surveyDef.questions, survey.responses
        ).id;
        survey.id = id;
        return survey;
    }

    // create... add a new record
    createMan(moduleType, 
        questions, responses) {

        // Generate SQL for question columns based on non-user provided, hard-coded SurveyDef information
        let columnStr = '';
        questions.forEach(q => {
            columnStr += q.colName + ', ';
        });
        columnStr = columnStr.substring(0, columnStr.length - 2);  // Trim off last ', '

        try {
            const query = `INSERT INTO PatientModule (
                moduleType, question1Response, question2Response, question3Response, question4Response, question5Response, question6Response, question7Response, question8Response, question9Response, question10Response, question11Response, question12Response, question13Response, question14Response, question15Response, question16Response, question17Response, question18Response, question19Response, question20Response, question21Response, question22Response
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
            
            const stmt = this.db.prepare(query);
            const info = stmt.run(moduleType, question1Response, question2Response, question3Response, question4Response, question5Response, question6Response, question7Response, question8Response, question9Response, question10Response, question11Response, question12Response, question13Response, question14Response, question15Response, question16Response, question17Response, question18Response, question19Response, question20Response, question21Response, question22Response);
            return {
                id: info.lastInsertRowid,
                question1Response,
                question2Response, 
                question3Response, 
                question4Response, 
                question5Response, 
                question6Response, 
                question7Response, 
                question8Response, 
                question9Response, 
                question10Response, 
                question11Response, 
                question12Response, 
                question13Response, 
                question14Response, 
                question15Response, 
                question16Response, 
                question17Response, 
                question18Response, 
                question19Response, 
                question20Response, 
                question21Response, 
                question22Response
            };
        } catch (error) {
            console.error('Error creating survey:', error);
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

            const query = `UPDATE PatientModule SET ${setClause} WHERE ID = ?`;
            const stmt = this.db.prepare(query);
            stmt.run(...values, id);

            return this.getById(id);
        } catch (error) {
            console.error('Error updating patient module record:', error);
            throw error;
        }
    }

    // delete... remove patient module 
    delete(id) {
        try {
            const query = 'DELETE FROM PatientModule WHERE ID = ?';
            const stmt = this.db.prepare(query);
            stmt.run(id);
            return true;
        } catch (error) {
            console.error('Error deleting patient module record:', error);
            throw error;
        }
    }
}

module.exports = PatientModuleModel;
