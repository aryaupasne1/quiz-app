const mongoose = require('mongoose');


const quizSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    img:String ,
    category:{
       type:String,
       required:true
    }
},{timestamps:true})


const Quiz = mongoose.model("Quiz",quizSchema);

module.exports=Quiz;
