const { PatientModule } = require("../data/module");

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
            const info = stmt.get(id);
            return new PatientModule([
                info.q_consent,
                info.q_need,
                info.q_whynot,
                info.q_time,
                info.q_vitals,
                info.q_vitalstime,
                info.q_postvitals,
                info.q_comfort,
                info.q_condition,
                info.q_tests,
                info.q_test_reason,
                info.q_medicine,
                info.q_medicinereasons,
                info.q_inform,
                info.q_privacy,
                info.q_cleanliness,
                info.q_respect,
                info.q_concern,
                info.q_payment,
                info.q_overall,
                info.q_best,
                info.q_worst]
              );
        } catch (error) {
            console.error('Error retrieving patient module:', error);
            throw error;
        }
    }

    // Create from a patient module object
    create(survey) {
        const id = this.createMan(survey.moduleType,
            PatientModule.def.questions, survey.responses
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
                moduleType, `+ columnStr +`
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
            
            const stmt = this.db.prepare(query);
            const info = stmt.run(moduleType, ...responses);
            return {
                id: info.lastInsertRowid,
                ...responses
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
