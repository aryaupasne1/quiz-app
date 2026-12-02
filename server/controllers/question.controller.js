const Ques =require('../models/question.model');
const Quiz =require('../models/quiz.model');
const mongoose = require('mongoose');

const getQuestionByQuizId=async(req,res)=>{
try{

       const quizId= req.params.quizId;
       const UserId = req.UserId;
       console.log(userId);
       if(!mongoose.Types.ObjectId.isValid(quizId)){
         return res.status(400).json({success:false,error:"Invalid quizId"});
       }
       const quizExists=await Quiz.exists({_id:quizId});
       if(!quizExists){
         return res.status(404).json({success:false,error:"Quiz not found"});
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
        const quizId= req.params.quizId;
        const { title, desc, options } = req.body;
        if(!mongoose.Types.ObjectId.isValid(quizId)){
          return res.status(400).json({success:false,error:"Invalid quizId"});
        }
        const quizExists=await Quiz.exists({_id:quizId});
        if(!quizExists){
          return res.status(404).json({success:false,error:"Quiz not found"});
        }
        const question=await Ques.create({
          title,
          desc,
          options: Array.isArray(options)
            ? options.map(({ title, isCorrect }) => ({ title, isCorrect }))
            : [],
          quiz: quizId,
          createdBy: req.userId,
        });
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
