/* For representing surveys
 * Survey questions are hardcoded, as the responses are stored directly in database columns unique to each question.
 * Survey questions are language-dependent.
 */

class SurveyResponse {
    constructor(surveyDef, responses) {
        this.surveyDef = surveyDef;
        this.responses = responses;

        // Ensure we can match questions to response values, 1:1
        if(responses.length != surveyDef.questions.length) {
            throw new Error("Number of responses does not match number of questions.");
        }
    }

    getResponseFor(questionNumber) {
        return responses[questionNumber];
    }
}

class SurveyQuestion {
    constructor(shortName, questionText) {
        this.shortName = shortName;
        this.questionText = questionText;
    }

    nameIn(lang) {
        return this.shortName[lang];
    }

    questionIn(lang) {
        return this.questionText[lang];
    }
}

class SurveyDef {
    constructor(questions, moduleType=null){
        this.moduleType = moduleType;
        this.questions = questions;
    }

    enumerateQuestionNames(lang) {
        let questionNames = [];
        questions.forEach(q => {
            questionNames.concat(q.nameIn(lang));
        });
        return questionNames;
    }

    enumerateQuestions(lang) {
        let questionNames = [];
        questions.forEach(q => {
            questionNames.concat(q.questionIn(lang));
        });
        return questionNames;
    }
}

module.exports = {
    SurveyDef,
    SurveyQuestion,
    SurveyResponse
};
