const mongoose=require('mongoose');
const {Schema,model} = mongoose;


const quesSchema=new Schema({
    title:{
       type:String,
       required:true,
    },
    createdBy:{},
    quiz:{
       type:Schema.Types.ObjectId,
       ref:"Quiz",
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
    }],
    createdBy:{
      type:Schema.Types.ObjectId,
      ref:"User"
    }
})

const Ques = model("Ques",quesSchema);
module.exports=Ques;