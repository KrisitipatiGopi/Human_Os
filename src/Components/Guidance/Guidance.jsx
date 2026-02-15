import React from "react";
import "./Guidance.css"

const Guidance = () => {
  return (
    <div className="bv-container">
      <h1 className="bv-title">Bringing Your Best Possible Version</h1>

      <p className="bv-intro">
        This is not a motivation framework.  
        It is a <strong>skill-building system</strong> designed to help you grow
        consciously, step by step.
      </p>

      {/* Goal */}
      <section className="bv-section">
        <h2>🎯 Goal</h2>
        <p>
          To design your growth intentionally and bring out your
          <strong> best possible version</strong>.
        </p>
      </section>

      {/* Task */}
      <section className="bv-section">
        <h2>🧠 Core Learning Task</h2>
        <ol className="bv-list">
          <li>Pick <strong>one skill</strong></li>
          <li>Search books and high-quality articles</li>
          <li>Extract key ideas and techniques using AI tools</li>
          <li>Pick <strong>one powerful idea</strong></li>
          <li>Apply short-term skill training</li>
          <li>Repeat for all categories</li>
          <li>Master → choose the next skill consciously</li>
        </ol>
      </section>

      {/* Categories */}
      <section className="bv-section">
        <h2>📚 Skills to Master</h2>
        <ul className="bv-categories">
          <li>Emotional Intelligence</li>
          <li>Communication Skills</li>
          <li>Mind Control (Thought & Focus)</li>
          <li>Physical Fitness + Thinking Ability</li>
          <li>Health – Food & Lifestyle</li>
        </ul>
      </section>

      {/* Example */}
      <section className="bv-section">
        <h2>🔍 Example: Emotional Intelligence</h2>

        <p><strong>Key Ideas:</strong></p>
        <ul>
          <li>Slow breathing reduces fear</li>
          <li>Thought diversion reduces anxiety</li>
        </ul>

        <p><strong>Chosen Technique:</strong> Slow Breathing</p>

        <div className="bv-flow">
          <span>Technique</span> →
          <span>Practice</span> →
          <span>Observation</span> →
          <span>Adjustment</span> →
          <span>Stability</span>
        </div>

        <p className="bv-note">
          Practice one technique daily for a short period.
          Mastery is built through repetition, not overload.
        </p>
      </section>

      {/* Philosophy */}
      <section className="bv-section bv-philosophy">
        <p>Don’t learn everything — learn what matters.</p>
        <p>Don’t chase motivation — build systems.</p>
        <p>Don’t rush mastery — train in short cycles.</p>
      </section>
    </div>
  );
};

export default Guidance;
