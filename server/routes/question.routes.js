const express=require('express');
const routes=express.Router();
const {getQuestionByQuizId,createQuestion} =require('../controllers/question.controller');
const {requireAuth}=require('../middleware/authMiddleware');


routes.get('/:quizId',requireAuth,getQuestionByQuizId);
routes.post('/:quizId',requireAuth,createQuestion);

module.exports=routes;