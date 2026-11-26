const mongoose=require('mongoose');
const Quiz =require('../models/quiz.model');
const {Schema,model} = mongoose;


const quesSchema=new Schema({
    title:{
       type:String,
       required:true,
    },
    quiz:{
       type:Schema.Types.ObjectId,
       ref:Quiz,
    },
    desc:String,
    options:[{
       title:{
        type:String,
        required:true,
       },
       isCorrect:{
        type:Boolean,
        required:true,
       }
    }]
})

const Ques = model("Ques",quesSchema);
module.exports=Ques;