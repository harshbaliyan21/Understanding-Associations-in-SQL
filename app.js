const express = require('express');
const db = require('./utils/db-connection');
const studentroutes = require('./routes/userroutes');

// models 
require('./models');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the Student API');
});

app.use('/students', studentroutes);

db.sync({ force:true }).then(() => {
    console.log("Database synced");
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});