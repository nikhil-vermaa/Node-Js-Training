const User = require("../models/userModel");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");


function homePage(request, response) {
  response.json({
    name: "home page",
  });
}

//about-user
function about(request, response) {
  response.json({
    address: "Dharan",
    name: "Nikhil",
    age: 20,
  });
}

//fetch-user
async function fetchUsers(request, response) {
  const data = await User.find();
  response.json({
    data: data,
  });
}

//User-register
async function userRegister(request, response) {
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
}

//User-deletion
async function deleteUser(request, response) {
  const id = request.body.id;
  await User.findByIdAndDelete(id);
  response.json({
    message: "User with that ID is deleted successfully!!!",
  });
}

//Fetch-user data
async function fetchUser(request, response) {
  const id = request.params.id;
  const data = await User.findById(id).select(["-password", "-__v", "-_id"]);
  response.json({
    data: data,
  });
}

//Update user
async function updateUser(request, response) {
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
}

//user login check
async function userLogin(req, res) {
  const { email, password } = req.body;
  const data = await User.findOne({ email: email });
  if (!data) {
    res.json({
      message: "Not registered",
    });
  } else {
    const isMatched = bcrypt.compareSync(password, data.password);
    if (isMatched) {
       const token = jwt.sign({email:data.email,name:data.name},process.env.JWT_SECRET,{
        expiresIn:"1d"
       })
        res.json({
        message: "Logged in Successful!",
        token
      });
    } else {
      res.json({
        message: "Invalid password",
      });
    }
  }
}

module.exports = {
  homePage,
  about,
  fetchUsers,
  fetchUser,
  deleteUser,
  updateUser,
  userLogin,
  userRegister,
};
