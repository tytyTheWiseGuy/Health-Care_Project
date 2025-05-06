const fs = require('fs');
const path = require('path');

const numFacilities = 2000;

// Max options for each question
const maxOptions = [
    numFacilities, 3, 4, 6, 4, 3, 5, 5, 2, 2, 4,
    4, 4, 4, 2, 4, 4, 4, 4, 4, 4,
    6, 6
];

let currentID = 1;

function generateData(max) {
    return Math.floor(Math.random() * max) + 1;
}
  
function generateAnswer(moduleType = 'patientSurvey') {
    const id = currentID++;
    const responses = maxOptions.map(max => generateData(max));
    return [id, moduleType, ...responses];
}
  
function generateCSV(entries = 10000, moduleType = 'patientSurvey') {
    const header = ['ID', 'moduleType',
        "q_faccode",
        "q_consent",
        "q_need",
        "q_whynot",
        "q_time",
        "q_vitals",
        "q_vitalstime",
        "q_postvitals",
        "q_comfort",
        "q_condition",
        "q_tests",
        "q_testreason",
        "q_medicine",
        "q_medicinereasons",
        "q_inform",
        "q_privacy",
        "q_cleanliness",
        "q_respect",
        "q_concern",
        "q_payment",
        "q_overall",
        "q_best",
        "q_worst"];
    const rows = [header];
  
    for (let i = 0; i < entries; i++) {
        rows.push(generateAnswer(moduleType));
    }
  
    return rows.map(row => row.join(',')).join('\n');
}

if (require.main === module) {
    console.log('Generating CSV...');
    const csv = generateCSV(100);
    const filePath = path.join(__dirname, 'patient_survey_data.csv');
    fs.writeFileSync(filePath, csv);
}
  
module.exports = {
    generateData,
    generateAnswer,
    generateCSV
};
