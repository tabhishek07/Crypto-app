const mongoose = require("mongoose");

const uri ="mongodb+srv://tabhishek2002:Abc123@users.snqge.mongodb.net/?retryWrites=true&w=majority&appName=Users";

function dbConnection() {
  mongoose
    .connect(uri)
    .then((response) => {
      console.log("DB CONNECT SUCCESS");
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = dbConnection;