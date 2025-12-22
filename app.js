//file imports
const express = require("express");
const dbConnection = require("./database/connection");
const User = require("./models/userModel");
const Blog = require("./models/blogModel");
const app = express();
const bcrypt = require("bcrypt");
const {
  homePage,
  about,
  fetchUsers,
  userRegister,
  deleteUser,
  fetchUser,
  updateUser,
  userLogin,
} = require("./controllers/userController");
const {
  fetchBlog,
  blogRegister,
  deleteBlog,
  updateBlog,
  fetchBlogs,
} = require("./controllers/blogController");
const dotEnv = require("dotenv").config();
const jwt = require("jsonwebtoken");
//main work here

 dbConnection();
app.use(express.json());

app.get("/", homePage);

app.get("/about", about);

//Fetch data from user table
app.get("/fetch-users", fetchUsers);

//Fetch data from blogs table
app.get("/fetch-blogs", fetchBlogs);

//Recieve data from user table
app.post("/register", userRegister);

// app.delete("/delete/:id", async function(request, response){
//     const id = request.params.id
//     await User.findByIdAndDelete(id)
//     response.json({
//         message : "User with that ID deleted successfully!!!"
//     })
// })

app.delete("/delete", deleteUser);

//For the model -> userModel (Assignment)

//For the database creation
app.post("/blogRegister", blogRegister);

//For database deletion
app.delete("/blogDelete", deleteBlog);

//for user data
app.get("/fetch-user/:id", fetchUser);

//for blog data
app.get("/fetch-blog/:id", fetchBlog);

//Update in the User table
app.patch("/updateUser/:id", updateUser);

//Update in the Blog table
app.patch("/updateBlog/:id", updateBlog);

//LOGIN
app.post("/login", userLogin);

app.listen(3000, function () {
  console.log("Server has started at port 3000");
});
