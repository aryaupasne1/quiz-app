require('dotenv').config()
const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
const PORT = 3000;
const MONGO_URI= process.env.MONGO_URI;
const quizRoutes = require('./routes/quiz.routes');
const questionRoutes = require('./routes/question.routes');
const userRoutes = require('./routes/user.routes');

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


app.use("/quiz",quizRoutes);
app.use("/question",questionRoutes);
app.use("/user",userRoutes);


app.listen(PORT, () => {
    console.log(`Sever is listening on ${PORT}`)
})