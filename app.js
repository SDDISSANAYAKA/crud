

const express = require('express');
const mongoose = require('mongoose');
const router = require('./Route/UserRoutes');

const app = express();

//connect middkeware
app.use(express.json()); 
app.use("/users", router);


// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017')
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });