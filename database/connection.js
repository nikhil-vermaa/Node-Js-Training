const mongoose = require("mongoose");

async function dbConnection() {
  await mongoose.connect(process.env.CONNECTION_STRING)
  console.log("Database connected successfully !!!")
}

module.exports = dbConnection