// Import the Express module, which is a framework for building web applications in Node.js.
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

/********************************
 * Express Setup
 */

// Create an instance of an Express application. This app object will be used to define routes and middleware.
const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view_templates'));

// Use public folder for static content
app.use(express.static('public'));

// Use body-parser middleware to parse URL-encoded and JSON data sent via POST requests.
// The { extended: false } option tells body-parser to use the classic encoding.
// !! It's important that these middlewares are defined BEFORE the routes.
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

/********************************
 * Page Routes
 */

// Load static index page:
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Start the server and make it listen on the specified port.
// Once the server starts, it logs a message to the console indicating where it is running.
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
