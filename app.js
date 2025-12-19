const express = require("express")
const dbConnection = require("./database/connection")
const User = require("./models/userModel")
const Blog = require("./models/blogModel")
const app = express()

dbConnection()

app.get("/", function(request, response){
    response.json({
        name : "home page"
    })
})

app.get("/about", function(request, response){
    response.json({
        address : "Dharan",
        name : "Nikhil",
        age : 20
    })
})

//Fetch data from user table
app.get("/fetch-users", async function(request, response){
    const data = await User.find()
       response.json({
            data : data
       })
    })

//Fetch data from blogs table
app.get("/fetch-blog", async function(request, response){
    const blog = await Blog.find()
    response.json({
        blog : blog
    })
})
app.listen(3000, function(){
    console.log("Server has started at port 3000")
})