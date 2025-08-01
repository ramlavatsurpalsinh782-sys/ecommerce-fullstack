const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://surpal:surpal22@cluster0.gchctvy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');

const db = mongoose.connection;


 db.on("connected",()=>{
     console.log("connected")
 })
module.exports = db;


