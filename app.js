const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/db-connection');
const userRoutes = require('./routes/userroutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);

sequelize.sync({ alter: true }).then(() => {
    console.log("Database synced");
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});