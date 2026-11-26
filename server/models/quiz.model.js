const mongoose = require('mongoose');

const {Schema,model} = mongoose;


const quizSchema= new Schema({
    title:{
        type:String,
        required:true
    },
    img:String ,
    category:{
       type:String,
       required:true
    }
},{timestmps:true})


const Quiz = model("Quiz",quizSchema);

module.exports=Quiz;
