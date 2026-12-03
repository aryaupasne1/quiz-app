import { Link } from 'react-router';
import '../css/footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-title">QuizNova</span>
          <p className="footer-tagline">Practice smarter, one quiz at a time.</p>
        </div>

        <nav className="footer-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <Link to="/login">Log in</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        © {year} QuizNova. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
