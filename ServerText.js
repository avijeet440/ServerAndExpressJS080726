const express = require("express");
const mongoose = require("mongoose");
const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/test")
    .then(() => {
        console.log("MongoDB connected")
    })
    .catch(() => {
        console.log(err);
    });

app.get("/", (req, res) => {
    res.send("Server is running")
})

app.listen(8000, () => {
    console.log("Server started successfully")
})