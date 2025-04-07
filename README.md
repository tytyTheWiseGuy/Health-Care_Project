# Healthcare Connectivity Solution

The basis of this design is two-fold: Firstly, this needs to be an online platform that turns data about healthcare providers into actionable insights for government officials and healthcare facilities. Secondly, citizens should be able to access this platform to identify where they can receive the treatments they need, while continuously providing feedback for further improvement.

## Development

To test the server, clone the repository and perform the following steps:

``` bash
./create_db.sh  # Creates a database with some sample data
cp .env.sample .env  # Creates a default dotenv configuration
```

Next, modify the `.env` file as desired.

To run the server:

``` bash
node server.js
```

## Operation

This project uses Bootstrap for frontend styling.
Stylesheets are compiled using SASS when the server is initialized.

SQLite is used for the database.
