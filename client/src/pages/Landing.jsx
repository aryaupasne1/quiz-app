import { useContext } from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import '../css/quiz.css';
import { useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthProvider';
import Navbar from '../components/navbar';
import Features from '../components/features';
import Footer from '../components/footer';

const Landing = () => {
  const [quizzes, setQuizzes] = useState(null);
  const navigate = useNavigate();

  const { isLogedin } = useContext(AuthContext);

  console.log(quizzes);

  console.log(isLogedin);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get("http://localhost:3000/quiz/all");
        setQuizzes(res?.data?.data)
        // console.log(res);
      } catch (error) {
        console.log(error);
      }
    }

    fetchQuiz();
  }, [])

  return (
    <>
      <div className="card-wrapper">
        {
          quizzes && quizzes.map((quiz) =>
            <div className="quiz-card"
              key={quiz.id}
              onClick={() => navigate(`/practice/${quiz._id}`)}
            >
              <h1>{quiz.title}</h1>
              <img src={quiz.img} alt="quiz-img" />
            </div>
          )
        }
      </div>
      <Features />
    </>
  )
}

export default Landing