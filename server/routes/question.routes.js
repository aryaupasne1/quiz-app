const express=require('express');
const routes=express.Router();
const {getQuestionByQuizId,createQuestion} =require('../controllers/question.controller');


routes.get('/:quizId',getQuestionByQuizId);
routes.post('/:quizId',createQuestion);

module.exports=routes;