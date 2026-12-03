import { useState,useContext } from 'react';
import { Link } from 'react-router';
import '../css/navbar.css';
import {AuthContext} from '../context/AuthProvider';
import { useNavigate } from 'react-router';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/AEtjO1WVH_4bTKknJ7Z0YgzPNaZkZjRs68fet0RDVbVaJ2R8nsd_3c3Lwm-CFS9OUv9Rbv7IccEe1I6Q575e5CEbTmzCz29Gpz3YNa1n2tcOOnSxPrz4_ASOTXC8WWIb_cZg4fhYnaWCxf89izWAZfQCmX0kBIGpA3Xs235Ffzj5kV8iA5Algg-ZCWiNHKE1WqlMd3qy36NLT-aOJjgEj0sTa656O_MhHRQySpROE0VoXF4p_M8tv8yvrlY0rG0P';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
];

const Navbar = () => {
  const [active, setActive] = useState('home');
  const {user,isLogedin,logout}=useContext(AuthContext);
  const navigate=useNavigate();

  

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="/" className="navbar-brand" onClick={() => setActive('home')}>
          <span className="navbar-title">QuizNova</span>
        </a>

        <nav className="navbar-links">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`navbar-link${active === id ? ' active' : ''}`}
              aria-current={active === id ? 'page' : undefined}
              onClick={() => setActive(id)}
            >
              {label}
            </a>
          ))}
        </nav>
         {user.role=="admin"&&<div onClick={()=>navigate("/admin/create-quiz")}>
             <a>Create Quiz</a>
         </div>}
        <div className="navbar-actions">
          {!isLogedin&&<Link to="/login" className="navbar-login">
            Log in
          </Link>}
          {isLogedin&&<div className="navbar-avatar">
            <span className="material-symbols-outlined">person</span>
          </div>}
          {isLogedin&&<div>
            <span onClick={()=>logout()}>logout</span>
          </div>}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
