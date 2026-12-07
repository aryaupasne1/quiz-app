import './App.css'
import Landing from './pages/Landing';
import { Routes, Route, Outlet } from 'react-router';
import QuizPractice from './pages/QuizPractice';
import Login from './pages/Login';
import Registration from './pages/registration';
import AuthProvider, { AuthContext } from './context/AuthProvider';
import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import MainLayout from './layout/mainLayout';
import CreateQuiz from './pages/CreateQuiz';

const ProtectRoute = ({role}) => {
  const {isLogedin,user} = useContext(AuthContext);
  const location = useLocation();
  if (!isLogedin)
    return <Navigate to="/login" />
  if (user.role !== role)
    return <div>Only {role} is allowed to access this page</div>
  return <Outlet />
}

function App() {

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<MainLayout />} >
          <Route index element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/practice/:quizId" element={<ProtectRoute role="user"/>}>
            <Route index element={<QuizPractice />} />
          </Route>

          <Route path='/admin/create-quiz' element={<ProtectRoute role="admin"/>}>
            <Route index element={<CreateQuiz />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
