import React from "react";

import "./About.css"

import profile_img from "../assets/profile_img.jpeg";
import charm from "../assets/charm.jpeg";
import book from "../assets/book.jpeg";


const About = () => {
  return (
    <div className="about-container">
      {/* Profile Section */}
      <div className="about-header">
        <img src={profile_img} alt="Abhishek Addanki" className="profile-img" />

        <div className="about-text">
          <p className="about-lead">
            I’m <strong>Abhishek Addanki</strong> — a computer science engineer,<strong>CEO and Founder Of Human_Os</strong> yes —
            but more importantly, a lifelong learner who chose growth as a way of life.
          </p>

          <p>
            I believe most people don’t fail because they lack talent.
            They struggle because no one ever showed them where to start,
            how to think, or how to learn properly.
          </p>

          <p className="about-highlight">That’s where I come in.</p>
        </div>
      </div>

      {/* Main Content */}
      <p>
        Over time, I’ve trained <strong>50+ individuals</strong> in public speaking,
        personal development, and one of the most underrated skills of all —
        <strong> learning how to learn</strong>.
      </p>

      <p>
        I don’t just teach concepts. I teach <strong>clarity</strong>.
        I help people understand how the mind works,
        how progress really happens,
        and how to stop feeling stuck.
      </p>

      {/* Books Section */}
      <h2 className="section-title">Books I’ve Written</h2>

      <div className="books-container">
        <div className="book-card">
          <img src={charm} alt="Charm with Storm book" />
          <p>Charm with Storm</p>
        </div>

        <div className="book-card">
          <img src={book} alt="Guide to Write Non-Fiction" />
          <p>Guide to Write Non-Fiction</p>
        </div>
      </div>

      <p>
        These books were written with the intention of giving back to society —
        not to impress, but to simplify.
        To make growth feel possible, practical,
        and real for everyday people.
      </p>

      <p className="about-bold">
        I won’t promise shortcuts or fake motivation.<br />
        What I offer is direction.
      </p>

      <p className="about-lines">
        I’ll show you where to begin,<br />
        how to move forward with purpose,<br />
        and how to design your life instead of reacting to it.
      </p>

      <p className="about-invite">
        Come, join us — and let’s grow, consciously.
      </p>
    </div>
  );
};

export default About;
