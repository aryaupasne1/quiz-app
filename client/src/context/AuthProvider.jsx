import React,{useState,createContext} from 'react';

export const AuthContext=createContext();

const AuthProvider = ({children}) => {
  const isLogin=localStorage.getItem("token")!=null?true:false;
   
   const [isLogedin,setIsLogdin]=useState(isLogin);

  function handleLoginSucc(token){
      localStorage.setItem("token",token);
      setIsLogdin(true);
  }

  return (
    <AuthContext.Provider value={{isLogedin:isLogedin,handleLoginSucc:handleLoginSucc}}> 
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;