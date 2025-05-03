/* This module will generate dynamic reports.
 *
 * Such reports will include overall satisfaction ratings, wait times, etc
 */

const PatientModuleModel = require("../models/PatientModule");
const SurveyModel = require("../models/Survey");
const { PatientModule } = require("./module");
const { ModuleType } = require("./survey");
const { patientSurvey } = require("./surveyStr");


const surveyModel = new SurveyModel(db);
const textSurveyModel = new PatientModuleModel(db);


/**
 * Generates a numeric score for a facility over a given time range,
 * with each question being equally weighted.
 * 
 * @param {number} facilityId 
 * @param {Date} timeStart 
 * @param {Date} timeEnd 
 * 
 * @returns {number} Score for this facility over this time range
 */
function holisticScore(facilityId, timeStart, timeEnd) {
    // TODO: Incorporate start, end time
    let score = 0;

    surveys = surveyModel.findByFacility(facilityId);
    survey.forEach(survey => {
        if(survey.moduleType == ModuleType.PatientSurvey) {  // TODO: Less arbitrary & include other module types
            patientSurvey = textSurveyModel.getById(survey.patientID);
            let subscore = (  patientSurvey.responses[0] * 5
                    +   (patientSurvey.responses[1] == 1 * 5 + patientSurvey.responses[1] == 2 * 2 + patientSurvey.responses[1] == 4 * 1)
                    +   (4 - patientSurvey.responses[3])
                    +   (patientSurvey.responses[4] == 1 * 5)
                    +   (5 - patientSurvey.responses[5])
                    +   (5 - patientSurvey.responses[6])
                    +   (patientSurvey.responses[7] == 1)
                    +   (patientSurvey.responses[8] == 1 * 5)
                    +   (patientSurvey.responses[9] == 1 * 5)
                    +   (patientSurvey.responses[11] == 1 * 5)
                    +   (patientSurvey.responses[13] == 1)
                    +   (4 - patientSurvey.responses[14])
                    +   (4 - patientSurvey.responses[15])
                    +   (4 - patientSurvey.responses[16])
                    +   (4 - patientSurvey.responses[17])
                    +   (4 - patientSurvey.responses[19])
            );

            score += subscore;
        }
    });

    // Divide by number => Compute mean
    score /= surveys.length;
    return score;
}
