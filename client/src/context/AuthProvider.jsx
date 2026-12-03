import React, { useState, createContext } from 'react';
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

// Read the token synchronously so auth state is correct on the very first render.
// (Reading it in useEffect left isLogedin=false for one render, which made
// ProtectRoute redirect to /login before the token was loaded.)
function getInitialUser() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

const AuthProvider = ({ children }) => {

  const initialUser = getInitialUser();
  const [user, setUser] = useState(initialUser || {});
  const [isLogedin, setIsLogdin] = useState(!!initialUser);


  function handleLoginSucc(token) {
    localStorage.setItem("token", token);
    const payload = jwtDecode(token);
    setIsLogdin(true);
    setUser(payload);
  }

  function logout(){
    localStorage.removeItem("token");
     window.location.reload();
  }

  return (
    <AuthContext.Provider value={{ isLogedin: isLogedin, handleLoginSucc: handleLoginSucc, user: user,logout:logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;