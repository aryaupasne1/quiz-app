const express=require('express');
const routes=express.Router();
const {getAllQUiz,createQuiz,deleteQuiz,updateQuiz} =require('../controllers/quiz.controller');
const {requireAuth,requireAdmin} =require('../middleware/authMiddleware');

routes.get("/all",getAllQUiz);

routes.post("/",requireAdmin,requireAuth,createQuiz);

routes.put("/:id",requireAdmin,updateQuiz);

routes.delete("/:id",requireAdmin,deleteQuiz)

module.exports=routes;



