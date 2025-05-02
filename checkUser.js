const { connectToDatabase } = require('./database'); // adjust if needed

const db = connectToDatabase();
const stmt = db.prepare("SELECT * FROM UserAccount WHERE phoneNumber = ?");
const user = stmt.get('2018414046');

console.log('📋 User record:', user);
