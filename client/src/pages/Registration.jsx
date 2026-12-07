// import { useState } from "react";
// import axios from 'axios';
// import { useNavigate } from "react-router";

// const Registartion = ()=>{
//   const [credential,setCredential]=useState({});

// }

// const handleChange=(e)=>{
//   const {name,value}=e.target;
//   setCredential({ ...credential, [name]: value });
// }

// const handleCreateUser= async(e)=>{
//   e.preventDefault();
//   try{

//   }catch(error){
//     console.log(error)
//   }
// }

import React, { useState } from 'react';
import axios from 'axios';
import '../css/registration.css';
import { useNavigate } from 'react-router';

const Registration = () => {

  const [credential, setCredential] = useState({});

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredential({ ...credential, [name]: value });
  }

  const handleRegister = async (e) => {
    e.preventDefault();

    if (credential.password !== credential.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/user/register",
        {
          name: credential.name,
          email: credential.email,
          password: credential.password
        }
      );

      alert(res.data.message);
      navigate("/login");

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Registration failed");
    }
  }

  return (
    <div className="registration-wrapper">

      <form className="registration-card" onSubmit={handleRegister}>

        <h1 className="registration-title">Create Account</h1>

        <p className="registration-subtitle">
          Register to start your quiz journey.
        </p>

        <div className="registration-field">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="registration-field">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            onChange={handleChange}
            required
          />
        </div>

        <div className="registration-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Create password"
            onChange={handleChange}
            required
          />
        </div>

        <div className="registration-field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm password"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="registration-btn">
          Register
        </button>

        <p className="registration-footer">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>

      </form>
    </div>
  )
}

export default Registration;