const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Ensure this line is correct

const app = express();
const dbConnection = require("./dbConnection.js");

app.use(express.json());
app.use(cors()); // Ensure this line is correct

app.get("/",(req, res)=>{
    res.send("Welcome to the API")
})

app.use("/api/v1", require("./routes/routes"));

app.listen(3001, () => {
    dbConnection();
    console.log('Server is running on port 3001');
});
