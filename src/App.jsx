import { useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Left from "./Components/Left/Left";
import Right from "./Components/Right/Right";
import "./index.css"


const App = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="mainContainer">
      <Navbar toggleMenu={() => setShowMenu(!showMenu)} />

      <div className="bottomContainer">
        <Left showMenu={showMenu} setShowMenu={setShowMenu} />

        <Right />
      </div>

    </div>
  );
};

export default App;
