import { useLocation, Link } from "react-router-dom";
import "../components/navbar.css"
function Navbar() {
  const location = useLocation();

  let title = "";

  if (location.pathname === "/") {
    title = "Home page";
  } else if (location.pathname === "/about") {
    title = "About Page";
  } else if (location.pathname === "/skills") {
    title = "Skills Page";
  } else if (location.pathname === "/projects") {
    title = "Projects Page";
  } else if (location.pathname === "/contact") {
    title = "Contact Page";
  } else {
    title = "Page Not Found";
  }

  return (
    <div className="navbar-title">
      <h1 className="navbar-title">{title}</h1>
      <Link to="/">Home</Link> |
      <Link to="/about">About</Link> | 
      <Link to="/skills">Skills</Link> | 
      <Link to="/projects">Projects</Link> | 
      <Link to="/contact">Contact</Link>
    </div>
  );
}

export default Navbar;