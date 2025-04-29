const fs = require('fs');
const path = require('path');

// Max options for each question
const maxOptions = [
    3, 4, 6, 4, 3, 5, 5, 2, 2, 4,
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
  
function generateCSV(entries = 100, moduleType = 'patientSurvey') {
    const header = ['ID', 'moduleType', ...maxOptions.map((_, i) => `question${i + 1}Response`)];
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
