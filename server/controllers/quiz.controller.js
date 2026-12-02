const Quiz = require('../models/quiz.model');
const mongoose = require('mongoose');

const getAllQUiz = async (req, res) => {
    try {
        const quizzes = await Quiz.find();
        res.status(200).json({ success: true, data: quizzes });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "fail load quiz"
        })
    }
}


const createQuiz = async (req, res) => {
    try {
        const { title, img, category } = req.body;

        if (!title) {
            return res.status(400).json({ success: false, error: "title is not provided" });
        }
        if (!category) {
            return res.status(400).json({ success: false, error: "category is not provided" });
        }
        const result = await Quiz.create({ title, img, category, createdBy: req.userId });
        res.status(201).json({ success: true, data: result });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: "fail to create" });
    }
}

const updateQuiz = async (req, res) => {
    try {
        const { title, img, category } = req.body;
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, error: "Invalid quiz id" });
        }
        const update = {};
        if (title) update.title = title;
        if (img) update.img = img;
        if (category) update.category = category;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({ success: false, error: "Nothing to update" });
        }

        const quiz = await Quiz.findByIdAndUpdate(id, update, { new: true, runValidators: true });
        if (!quiz) {
            return res.status(404).json({ success: false, error: "Quiz not found" });
        }
        res.status(200).json({ success: true, data: quiz });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "fail to update" });
    }
}

const deleteQuiz=async(req,res)=>{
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
}

module.exports = {
    getAllQUiz,
    createQuiz,
    updateQuiz,
    deleteQuiz
}