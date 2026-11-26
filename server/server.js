require('dotenv').config()
const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
const PORT = 3000;
const MONGO_URI= process.env.MONGO_URI;
const Quiz=require('./models/quiz.model');
const Ques = require('./models/question.model');

const app = express();
app.use(cors());
app.use(express.json());


async function connectDB(){
    try{ 
      await mongoose.connect(MONGO_URI);
      console.log("Database connected successfully")
    }catch(error){
       console.log(error);
    }
} 
connectDB();


app.get('/quiz/all',async(req,res)=>{
    try{
      const quizzes=await Quiz.find();
      res.status(200).json({success:true,data:quizzes});
    }catch(error){
         res.status(500).json({
            success: false,
            message: "fail load quiz"
        })
    }
})

// create Quiz 
app.post('/quiz',async(req,res)=>{
    try{
      const {title,img,category}=req.body;
      if(!title){
        res.status(400).send({success:false,error:"title is not provided"});
      }
      if(!category){
        res.status(400).send({success:false,category:"Cateogory is not provided"});
      }
      const result=await Quiz.create(req.body);
       res.status(201).json({success:true,data:result});
    }catch(error){
        res.status(500).json({success:true,message:"fail to create"});
    }
})


app.put('/quiz/:id',async(req,res)=>{
    try{
        const {title,category}=req.body;
        const id= req.params.id;
        console.log(id,title);
        const update ={};
        if(title){
            update.title=title;
        }
        if(category){
            update.category=category;
        }
      
        await Quiz.findByIdAndUpdate(id,update);
        res.status(200).json({success:true,message:"Quiz Updated Successfully"})
    }catch(error){
        console.log(error);
         res.status(500).json({success:false,message:"fail to update"});
    }
})


app.delete('/quiz/:id',async(req,res)=>{
    try{
       const id= req.params.id;
       const quiz=await Quiz.find({id:id});
       if(!quiz)
         res.status(404).send({success:false,error:"Quiz not found"});
       await Quiz.findByIdAndDelete(id);
       res.status(202).send({success:true,message:"Quiz Deleted Successfully"});
    }catch(error){
        console.log(error);
      res.status(500).json({success:false,error:"fail to delete"});
    }
})

// getQuestionsByQuizId
app.get("/question/:quizId",async(req,res)=>{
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
})



// createQuestion 

app.post("/question/:quizId",async(req,res)=>{
    try{
        const question=await Ques.create({...req.body,quiz:req.params.quizId});
         res.status(201).json({success:true,data:question});
    }catch(error){
        console.log(error);
        res.status(500).json({success:false,error:"fail to create"});
    }
})








app.listen(PORT, () => {
    console.log(`Sever is listening on ${PORT}`)
})