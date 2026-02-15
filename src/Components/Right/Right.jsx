import { Routes, Route } from "react-router-dom";

import Book from "../Book/Book";
import Skill from "../Skill/Skill";
import Guidance from "../Guidance/Guidance";
import Emotions from "../Emotions/Emotions";
import Descipline from "../Descipline/Descipline";
import About from "../About/About"
import Contact from "../Contact/Contact";
import Home from "../Home/Home";

import "./Right.css"

const Right = () => {
  return (
    <div className="rightContainer">
      <Routes>
        {/* DEFAULT PAGE */}
        <Route path="/" element={<Home />} />

        <Route path="/discipline" element={<Descipline />} />
        <Route path="/book" element={<Book />} />
        <Route path="/skill" element={<Skill />} />
        <Route path="/emotions" element={<Emotions />} />
        <Route path="/guidance" element={<Guidance />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default Right;
