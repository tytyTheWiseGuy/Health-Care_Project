// Require importing env vars
require('dotenv').config();

// Pulls configuration from env vars into constants

exports['WEBAPP_PORT'] = process.env['SERVER_PORT'] || 3000;
exports['LOG_FILE'] = process.env['LOG_FILE'] || 'access.log';
exports['DEBUG'] = ['yes', 'on', 'true'].includes(process.env['DEBUG']);
