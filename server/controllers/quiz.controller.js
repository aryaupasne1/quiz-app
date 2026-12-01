const Quiz = require('../models/quiz.model');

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
        const userId=req.userId;
    
        if (!title) {
            res.status(400).send({ success: false, error: "title is not provided" });
        }
        if (!category) {
            res.status(400).send({ success: false, category: "Cateogory is not provided" });
        }
        const result = await Quiz.create(req.body);
        res.status(201).json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: true, message: "fail to create" });
    }
}

const updateQuiz = async (req, res) => {
    try {
        const { title, category } = req.body;
        const id = req.params.id;
        console.log(id, title);
        const update = {};
        if (title) {
            update.title = title;
        }
        if (category) {
            update.category = category;
        }

        await Quiz.findByIdAndUpdate(id, update);
        res.status(200).json({ success: true, message: "Quiz Updated Successfully" })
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