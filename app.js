const express = require("express")
const app = express()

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


app.listen(3000, function(){
    console.log("Server has started at port 3000")
})