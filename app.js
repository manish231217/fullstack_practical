const express = require("express");
const app = express();
const mongoose = require("mongoose");

app.set("view engine","ejs");

app.get("/",(req,res)=>{
    res.send("Home PAge")
})

const PORT = 4500;
app.listen(PORT,()=>{
    console.log("server run at port ",PORT);
})
