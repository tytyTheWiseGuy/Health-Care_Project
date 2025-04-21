/* For representing surveys
 * Survey questions are hardcoded, as the responses are stored directly in database columns unique to each question.
 * Survey questions are language-dependent.
 */

class SurveyQuestion {
    constructor(colName, shortName, questionText) {
        this.shortName = shortName;
        this.questionText = questionText;
        this.colName = colName;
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
    SurveyQuestion
};
