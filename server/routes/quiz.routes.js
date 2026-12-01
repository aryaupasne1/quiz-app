const express=require('express');
const routes=express.Router();

const {getAllQUiz,createQuiz,deleteQuiz,updateQuiz} =require('../controllers/quiz.controller');


routes.get("/all",getAllQUiz);

routes.post("/",requireAuth,createQuiz);

routes.put("/:id",updateQuiz);

routes.delete("/:id",deleteQuiz)

module.exports=routes;