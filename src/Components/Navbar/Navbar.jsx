import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ toggleMenu }) => {
  return (
    <div className="navContainer">
      <div className="home">
        <Link to="/"> <h3>Home</h3></Link>
      </div>
      
      <div className="rightNav">
        <Link to="/about"><h3>About</h3></Link>
        <Link to="/contact"><h3>Contact</h3></Link>
      </div>


      <div className="menuIcon" onClick={toggleMenu}>
        ☰
      </div>
    </div>
  );
};

export default Navbar;
