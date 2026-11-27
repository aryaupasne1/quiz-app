const express=require('express');

const routes = express.Router();
const {createUser} = require('../controllers/user.controller');

routes.post('/register',createUser);

module.exports=routes
