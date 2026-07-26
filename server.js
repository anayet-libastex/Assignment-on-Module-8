const express = require("express");
const app = express();
require("dotenv").config();

//Home Route
app.get("/", (req, res) => {
    res.json({
        "message": "Welcome to Express.js Server"
    })
})
//About Route
app.get("/about", (req, res) => {
    res.json({
        "message": "This is About Page"
    })
})
//Contact Route
app.get("/contact", (req, res) => {
    res.json({
        "message": "This is Contact Page"
    })
})
//Services Route
app.get("/services", (req, res) => {
    res.json({
        "message": "Our Services"
    })
})
//Students Route
app.get("/students", (req, res) => {
    res.json({
         "message": "Student List"
    })
})

app.listen(process.env.PORT, () => {
    console.log(`Server is running on Port ${process.env.PORT}`)
})
