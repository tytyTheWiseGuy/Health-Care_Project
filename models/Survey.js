const SurveyResponse = require("../data/surveyResponse");

function surveyResponseByRow(row) {
    return new SurveyResponse(
        [  // TODO: Prevent so much repetition of these column names
            row.q_lang,
            row.q_confirmation,
            row.q_codeknowledge,
            row.q_faccode,
            row.q_age,
            row.q_sex,
            row.q_pregnant,
            row.q_service
        ],
        row.Name, row.memo, row.uploadedBy, row.moderatedBy,
        row.uploadDate, row.moderatedDate, row.moderationStatus,
        row.moderationComment, row.moduleType,
        row.auditID, row.patientID, row.webID
    );
}

class SurveyModel {
    constructor(db) {
        this.db = db;
    }

    // read... get all surveys
    getAll() {
        let allArr = [];
        try {
            const query = 'SELECT * FROM Survey ORDER BY ID DESC';
            const stmt = this.db.prepare(query);
            allArr = stmt.all();
        } catch (error) {
            console.error('Error retrieving surveys:', error);
            throw error;
        }

        // Process into SurveyResponse objects
        let allObj = [];
        allArr.forEach(element => {
            allObj.concat(
                surveyResponseByRow(element)
            );
        });
    }

    // read... get survey by id
    getById(id) {
        try {
            const query = 'SELECT * FROM Survey WHERE ID = ?';
            const stmt = this.db.prepare(query);
            return surveyResponseByRow(stmt.get(id));
        } catch (error) {
            console.error('Error retrieving survey:', error);
            throw error;
        }
    }

    // Create from a Survey object
    create(survey) {
        const id = this.createMan(
            survey.name, survey.memo, survey.uploadedBy, survey.moderatedBy, survey.uploadDate,
            survey.moderatedDate, survey.moderationStatus, survey.moderationComment, survey.moduleType,
            survey.surveyDef.questions, survey.responses,
            survey.auditID, survey.patientID, survey.webID
        ).id;
        survey.id = id;
        return survey;
    }

    // create... add a new survey
    createMan(name, memo, uploadedBy, moderatedBy, uploadDate, moderatedDate, 
           moderationStatus, moderationComment, moduleType, 
           questions, responses,
           auditID, patientID, webID) {

        // Generate SQL for question columns based on non-user provided, hard-coded SurveyDef information
        let columnStr = '';
        questions.forEach(q => {
            columnStr += q.colName + ', ';
        });
        columnStr = columnStr.substring(0, columnStr.length - 2);  // Trim off last ', '

        try {
            const query = `INSERT INTO Survey (
                Name, memo, uploadedBy, moderatedBy, uploadDate,
                moderatedDate, moderationStatus, moderationComment,
                moduleType, auditID, patientID, webID, ` + columnStr + `
            ) VALUES ( ?` + ', ?'.repeat(11 + responses.length) + `)`;
            
            const stmt = this.db.prepare(query);
            const info = stmt.run(
                name, memo, uploadedBy, moderatedBy, uploadDate,
                moderatedDate, moderationStatus, moderationComment,
                moduleType, auditID, patientID, webID, ...responses  // Unpack responses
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
        if('id' in id) id = id.id;  // If an object with attr id, go with that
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

    findByFacility(facId) {
        try {
            const query = 'SELECT * FROM Survey WHERE q_faccode = ?';
            const stmt = this.db.prepare(query);
            return stmt.all(facId);
        } catch (error) {
            console.error('Error finding surveys by facility:', error);
            throw error;
        }
    }

    findByFacilityDateRange(facId, timeStart, timeEnd) {
        try {
            const query = 'SELECT * FROM Survey WHERE q_faccode = ? AND uploadDate < ? AND uploadDate > ?';
            const stmt = this.db.prepare(query);
            return stmt.all(facId, new Date(timeEnd).getTime(), new Date(timeStart).getTime());
        } catch (error) {
            console.error('Error finding surveys by facility:', error);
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