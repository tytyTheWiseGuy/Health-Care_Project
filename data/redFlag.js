const { SurveyResponse, ModStatus } = require('./survey');

class RedFlagSystem {
    constructor(options = {}) {
        this.thresholds = {
            individualRating: options.individualRating || 3, 
            averageRating: options.averageRating || 3.5,    
            consecutiveLowRatings: options.consecutiveLowRatings || 2 
        };
    }

    /**
     * see if a survey response needs attention
     * @param {SurveyResponse} surveyResponse the survey response to check
     * @returns {Object} object containing flag status
     */
    checkSurveyResponse(surveyResponse) {
        if (!surveyResponse || !surveyResponse.responses) {
            return { needsAttention: false, reason: 'Invalid survey response' };
        }

        const lowRatings = surveyResponse.responses.filter(rating => 
            typeof rating === 'number' && rating < this.thresholds.individualRating
        );

        if (lowRatings.length > 0) {
            return {
                needsAttention: true,
                reason: 'Contains low ratings',
                lowRatings: lowRatings,
                surveyId: surveyResponse.patientID || surveyResponse.webID || surveyResponse.auditID
            };
        }

        return { needsAttention: false };
    }

    /**
     * check multiple survey responses for patterns that need attention
     * @param {Array<SurveyResponse>} surveyResponses - array of survey responses to check
     * @returns {Object} object containing flag status
     */
    checkSurveyResponses(surveyResponses) {
        if (!Array.isArray(surveyResponses)) {
            return { needsAttention: false, reason: 'Invalid input' };
        }

        const results = {
            needsAttention: false,
            flaggedSurveys: [],
            averageRating: 0,
            lowRatingCount: 0
        };

        let totalRating = 0;
        let ratingCount = 0;
        let consecutiveLowCount = 0;

        surveyResponses.forEach(response => {
            const check = this.checkSurveyResponse(response);
            if (check.needsAttention) {
                results.flaggedSurveys.push(check);
                results.needsAttention = true;
                consecutiveLowCount++;
            } else {
                consecutiveLowCount = 0;
            }

            if (response.responses) {
                //average
                const numericResponses = response.responses.filter(r => typeof r === 'number');
                if (numericResponses.length > 0) {
                    totalRating += numericResponses.reduce((a, b) => a + b, 0);
                    ratingCount += numericResponses.length;
                }
            }
        });

        if (ratingCount > 0) {
            results.averageRating = totalRating / ratingCount;
            if (results.averageRating < this.thresholds.averageRating) {
                results.needsAttention = true;
                results.reason = 'Average rating below threshold';
            }
        }

        if (consecutiveLowCount >= this.thresholds.consecutiveLowRatings) {
            results.needsAttention = true;
            results.reason = 'Multiple consecutive low ratings detected';
        }

        return results;
    }

    /**
     * update threshold values
     * @param {Object} newThresholds updated threshold values to set
     */
    updateThresholds(newThresholds) {
        this.thresholds = {
            ...this.thresholds,
            ...newThresholds
        };
    }
}

module.exports = RedFlagSystem; 