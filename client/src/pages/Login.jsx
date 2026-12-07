import React, { useState,useContext } from 'react';
import axios from 'axios';
import '../css/login.css';
import '../css/registration.css';
import {AuthContext} from '../context/AuthProvider';
import { useNavigate, useLocation } from 'react-router';
import { Link } from 'react-router';

const Login = () => {
  const [credential, setCredential] = useState({});

  const {handleLoginSucc}=useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setCredential({ ...credential, [name]: value });
  }

  const handleLogin =async (e) => {
    e.preventDefault();
    try {
     const res= await axios.post("http://localhost:3000/user/login", credential);
     handleLoginSucc(res?.data?.data?.token);
     // Go back to the page that sent us to login, or home if opened directly
     navigate("/");
    }catch(error){
      console.log(error);
    }
  }

  return (
    <div className="login-wrapper">
      <form className="login-card">
        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">Welcome back! Please sign in to continue.</p>

        <div className="login-field">
          <label htmlFor="email">Email</label>
          <input type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            onChange={(e) => handleChange(e)}

          />
        </div>

        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password"
            placeholder="Enter your password"
            onChange={(e) => handleChange(e)}
          />
        </div>

        <button type="submit" className="login-btn" onClick={(e)=>handleLogin(e)}>Login</button>

        <p className="login-footer">
           Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
