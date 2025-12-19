const mongoose = require("mongoose");

async function dbConnection() {
  await mongoose.connect(
    "mongodb+srv://node_js_workshop:NikhilVerma@cluster0.lqod6ac.mongodb.net/?appName=Cluster0"
  )
  console.log("Database connected successfully !!!")
}

module.exports = dbConnection