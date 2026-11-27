const Ques =require('../models/question.model');

const getQuestionByQuizId=async(req,res)=>{
try{
       const quizId= req.params.quizId;
       if(!mongoose.Types.ObjectId.isValid(quizId)){
         return res.status(400).json({success:false,error:"Invalid quizId"});
       }
       const questions=await Ques.find({quiz:quizId}).populate("quiz");
       res.status(200).json({success:true,data:questions});
    }catch(error){
         console.log(error);
         res.status(500).json({success:false,error:"fail to fetch"});
    }
}

// createQuestion 

const createQuestion=async(req,res)=>{
     try{
        const question=await Ques.create({...req.body,quiz:req.params.quizId});
         res.status(201).json({success:true,data:question});
    }catch(error){
        console.log(error);
        res.status(500).json({success:false,error:"fail to create"});
    }

}

module.exports={
    getQuestionByQuizId,
    createQuestion
}