import './App.css'
import Landing from './pages/Landing';
import { Routes, Route } from 'react-router';
import QuizPractice from './pages/QuizPractice';
import Login from './pages/Login';
import  AuthProvider  from './context/AuthProvider';

function App() {
 
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/practice/:quizId" element={<QuizPractice />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
