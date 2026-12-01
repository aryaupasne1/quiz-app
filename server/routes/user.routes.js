const express=require('express');

const routes = express.Router();
const {createUser,handleLogin} = require('../controllers/user.controller');

routes.post('/register',createUser);
routes.post('/login',handleLogin);

module.exports=routes
