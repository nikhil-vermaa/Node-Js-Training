//file imports
const express = require("express");
const dbConnection = require("./database/connection");
const User = require("./models/userModel");
const Blog = require("./models/blogModel");
const app = express();
const bcrypt = require("bcrypt");
const dotEnv = require("dotenv").config();

//main work here
dbConnection();
app.use(express.json());

app.get("/", function (request, response) {
  response.json({
    name: "home page",
  });
});

app.get("/about", function (request, response) {
  response.json({
    address: "Dharan",
    name: "Nikhil",
    age: 20,
  });
});

//Fetch data from user table
app.get("/fetch-users", async function (request, response) {
  const data = await User.find();
  response.json({
    data: data,
  });
});

//Fetch data from blogs table
app.get("/fetch-blogs", async function (request, response) {
  const blog = await Blog.find();
  response.json({
    blog: blog,
  });
});

//Recieve data from user table
app.post("/register", async function (request, response) {
  const name = request.body.name;
  const email = request.body.email;
  const password = request.body.password;
  // const id = request.body._id

  //const {name, email, password} = request.body
  // console.log(name, email, password)
  await User.create({
    name: name,
    email: email,
    password: bcrypt.hashSync(password, 20),
  });
  response.json({
    message: "User registered successfully!!!",
  });
});

// app.delete("/delete/:id", async function(request, response){
//     const id = request.params.id
//     await User.findByIdAndDelete(id)
//     response.json({
//         message : "User with that ID deleted successfully!!!"
//     })
// })

app.delete("/delete", async function (request, response) {
  const id = request.body.id;
  await User.findByIdAndDelete(id);
  response.json({
    message: "User with that ID is deleted successfully!!!",
  });
});

//For the model -> userModel (Assignment)

//For the database creation
app.post("/blogRegister", async function (request, response) {
  const title = request.body.title;
  const subtitle = request.body.subtitle;
  const description = request.body.description;
  // console.log(title, subtitle, description)

  await Blog.create({
    title: title,
    subtitle: subtitle,
    description: description,
  });

  response.json({
    message: "Information of the blog is registered!!!",
  });
});

//For database deletion
app.delete("/blogDelete", async function (request, response) {
  const id = request.body.id;
  await Blog.findByIdAndDelete(id);
  response.json({
    message: "Data deleted for the given id!!!",
  });
});

//for user data
app.get("/fetch-user/:id", async function (request, response) {
  const id = request.params.id;
  const data = await User.findById(id).select(["-password", "-__v", "-_id"]);
  response.json({
    data: data,
  });
});

//for blog data
app.get("/fetch-blog/:id", async function (request, response) {
  const id = request.params.id;
  const blog = await Blog.findById(id).select(["-_id", "-__v"]);
  response.json({
    blog: blog,
  });
});

//Update in the User table
app.patch("/updateUser/:id", async function (request, response) {
  const id = request.params.id;
  const name = request.body.name;
  const email = request.body.email;
  const password = request.body.password;
  await User.findByIdAndUpdate(id, {
    name: name,
    email: email,
    password: password,
  });
  response.json({
    message: "Updated successfully!!!",
  });
});

//Update in the Blog table
app.patch("/updateBlog/:id", async function(request, response){
  const id = request.params.id
  const title = request.body.title
  await Blog.findByIdAndUpdate(id, {
    title : title
  })
  response.json({
    message : "Updated successfully!"
  })
})

//LOGIN
app.post("/login", async function(req, res){
  const {email, password} = req.body;
  const data = await User.findOne({email : email})
  if(!data){
    res.json({
      message : "Not registered"
    })
  }
  else{
    const isMatched = bcrypt.compareSync(password, data.password)
    if(isMatched){
      res.json({
        message : "Logged in Successful!"
      })
    }
    else{
      res.json({
        message : "Invalid password"
      })
    }
  }
})

app.listen(3000, function () {
  console.log("Server has started at port 3000");
});
