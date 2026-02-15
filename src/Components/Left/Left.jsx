import { Link } from "react-router-dom";
import "./Left.css";

const Left = ({ showMenu, setShowMenu }) => {
  const closeMenu = () => setShowMenu(false);

  return (
    <div className={`leftContainer ${showMenu ? "active" : ""}`}>


      <Link to="/discipline" onClick={closeMenu}>
        <h2>Discipline</h2>
      </Link>

      <Link to="/book" onClick={closeMenu}>
        <h2>Learning a Book</h2>
      </Link>

      <Link to="/skill" onClick={closeMenu}>
        <h2>Learning a Skill</h2>
      </Link>

      <Link to="/emotions" onClick={closeMenu}>
        <h2>Managing Emotions</h2>
      </Link>

      <Link to="/guidance" onClick={closeMenu}>
        <h2>Extra Guidance</h2>
      </Link>

    </div>
  );
};

export default Left;
