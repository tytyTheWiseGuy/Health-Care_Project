/* This module will generate dynamic reports.
 *
 * Such reports will include overall satisfaction ratings, wait times, etc
 */

const { ModuleType } = require("./survey");
const { patientSurvey } = require("./surveyStr");

/**
 * Generates a numeric score for a facility over a given time range,
 * with each question being equally weighted.
 * 
 * @param {number} facilityId 
 * @param {Date} timeStart 
 * @param {Date} timeEnd 
 * 
 * @returns {Number} Total score for this facility over this time range
 */
function holisticScore(surveyModel, textSurveyModel, facilityId, timeStart, timeEnd) {
    let score = 0;
    let count = 0;

    surveys = surveyModel.findByFacilityDateRange(facilityId, timeStart, timeEnd);
    console.log(surveys);
    surveys.forEach(survey => {
        count++;
        if(survey.moduleType == ModuleType.PatientSurvey) {  // TODO: Less arbitrary & include other module types
            let patientSurvey = textSurveyModel.getById(survey.patientID);
            console.log("Patient survey");
            console.log(patientSurvey);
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
            console.log("SUBSCORE: " + subscore);

            score += subscore;
        }
    });

    // Divide by number => Compute mean
    score /= Math.max(count, 1);
    return score;
}

/**
 * Runs a report of a given facility
 * @param {Number} facilityId id code for the facility
 * @param {Date} timeStart Time to go back to
 * @param {Number} numPoints Number of points to return
 * 
 * @returns {Array[Number]} An array of scores for the given time range
 */
function holisticScoreTrend(surveyModel, textSurveyModel, facilityId, timeStart, numPoints) {
    let retArr = [];
    let step = (Date.now() - timeStart) / numPoints;

    while(timeStart < Date.now()) {
        retArr.concat([holisticScore(surveyModel, textSurveyModel, facilityId, timeStart, timeStart+step)]);
        timeStart += step;
    }

    return retArr;
}

/**
 * Runs a report, averaged between all facilities
 * @param {Date} timeStart Time to go back to
 * @param {Number} numPoints Number of points to return
 * 
 * @returns {Array[Number]} An array of scores for the given time range
 */
function holisticScoreTrendAll(surveyModel, healthFacilityModel, textSurveyModel, timeStart, numPoints) {
    let retArr = [];
    let step = (new Date(Date.now()).getTime() - new Date(timeStart).getTime()) / numPoints;

    // Set of all facilities
    let allFacilities = healthFacilityModel.getAll();

    while(new Date(timeStart) < Date.now()) {
        // Compute avg for all facilities manually
        // Improbable TODO: Have the db handle this with a clever SQL query
        let avgScore = 0;
        let count = 0;
        allFacilities.forEach(facility => {
            count++;
            const val = holisticScore(surveyModel, textSurveyModel, facility.ID, timeStart, new Date(timeStart.getTime()+step));
            avgScore += (val === NaN) ? 0 : val;
        });
        avgScore /= Math.max(count, 1);
        
        console.log("-- AVGSCORE -- -- -- " + avgScore);

        // Concat to list
        retArr = [...retArr, avgScore];
        timeStart = new Date(timeStart.getTime()+step);
    }

    console.log(retArr);
    return retArr;
}

function avgWaitTime(surveyModel, textSurveyModel) {
    return " -- not yet implemented -- ";
}

module.exports = {holisticScore, holisticScoreTrend, holisticScoreTrendAll, avgWaitTime};
