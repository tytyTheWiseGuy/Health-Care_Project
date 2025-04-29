const assert = require('assert');
const fs = require('fs');
const path = require('path');

const { generateData, generateAnswer, generateCSV } = require('../data/sample');

describe('Sample Data Generator Tests', function() {
    it('should generate a number within valid range for a single question', function() {
        const max = 5;
        for (let i = 0; i < 100; i++) {
            const value = generateData(max);
            assert.ok(value >= 1 && value <= 5, `Generated value ${value} is not within 1 and ${max}`);
        }
    });

    it('should generate a complete survey answer array', function() {
        const answer = generateAnswer('patientSurvey');
        assert.strictEqual(typeof answer[0], 'number');
        assert.strictEqual(answer[1], 'patientSurvey');
        assert.strictEqual(answer.length, 24); // 1 ID + 1 moduleType + 22 questions

        const maxOptions = [
            3, 4, 6, 4, 3, 5, 5, 2, 2, 4,
            4, 4, 4, 2, 4, 4, 4, 4, 4, 4,
            6, 6
        ];
        for (let i = 0; i < maxOptions.length; i++) {
            assert.ok(
                answer[i + 2] >= 1 && answer[i + 2] <= maxOptions[i],
                `Question ${i + 1} response ${answer[i + 2]} out of range (1-${maxOptions[i]})`
            );
        }
    });

    it('should generate a valid CSV string', function() {
        const csvString = generateCSV(10, 'patientSurvey');
        assert.strictEqual(typeof csvString, 'string');

        const lines = csvString.split('\n');
        assert.strictEqual(lines.length, 11); // 1 header + 10 entries

        const header = lines[0].split(',');
        assert.strictEqual(header.length, 24); // 1 ID + 1 moduleType + 22 questions
    });

    it('should write and read a CSV file correctly', function() {
        const tempCsvPath = path.join(__dirname, 'temp_patient_survey.csv');
        const csvContent = generateCSV(5, 'patientSurvey');

        fs.writeFileSync(tempCsvPath, csvContent);

        assert.ok(fs.existsSync(tempCsvPath));

        const readContent = fs.readFileSync(tempCsvPath, 'utf-8');
        const lines = readContent.trim().split('\n');
        assert.strictEqual(lines.length, 6); // 1 header + 5 data rows

        fs.unlinkSync(tempCsvPath);
    });
});
