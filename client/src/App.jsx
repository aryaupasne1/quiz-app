import { useState } from 'react'
import './App.css'
import Landing from './pages/Landing';
import { Routes, Route } from 'react-router';
import QuizPractice from './pages/QuizPractice';
import Login from './pages/Login';
import  AuthContext  from './context/AuthContext';

function App() {
 
  return (
    <AuthContext>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/practice/:quizId" element={<QuizPractice />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </AuthContext>
  )
}

export default App
