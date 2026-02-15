import React, { useState } from "react";
import "./Skill.css";

const Skill = () => {
  const [activeTab, setActiveTab] = useState("long");

  return (
    <div className="skill-wrapper">
      <div className="skill-card">

        <h1 className="skill-title">
          Skill Learning Framework
        </h1>

        <div className="tab-container">
          <button
            className={activeTab === "long" ? "tab active" : "tab"}
            onClick={() => setActiveTab("long")}
          >
            Long-Term Learning
          </button>

          <button
            className={activeTab === "short" ? "tab active" : "tab"}
            onClick={() => setActiveTab("short")}
          >
            Short-Term Learning
          </button>
        </div>

        <div className="skill-content">

          {activeTab === "long" && (
            <div className="fade-in">
              <h2>How to Learn Any Skill for Long-Term Use</h2>

              <section>
                <h3>🎯 Goal</h3>
                <p>
                  Transform raw knowledge into real skill and continuously
                  improve it for long-term mastery.
                </p>
              </section>

              <section>
                <h3>Step 1: Collect the Theory</h3>
                <ul>
                  <li>Understand what the skill is</li>
                  <li>Learn the basic rules</li>
                  <li>Identify main techniques</li>
                  <li>Break the skill into sub-skills</li>
                  <li>Focus on one sub-skill at a time</li>
                </ul>
              </section>

              <section className="highlight-box">
                <strong>Ways to Understand a Sub-Skill:</strong>
                <ul>
                  <li>Watch someone perform it</li>
                  <li>Watch step-by-step explanations</li>
                  <li>Read books or structured courses</li>
                </ul>
                <p><strong>Understanding comes before practice.</strong></p>
              </section>

              <section>
                <h3>Step 2: Practice by Doing</h3>
                <ul>
                  <li>Start practicing the sub-skill</li>
                  <li>Repeat the same action again and again</li>
                  <li>Continue until it feels natural</li>
                </ul>
              </section>

              <section className="highlight-box">
                <strong>Important Notice:</strong>
                <ul>
                  <li>Do not recall theory while practicing</li>
                  <li>Do not overthink</li>
                  <li>Keep your mind empty</li>
                  <li>Just repeat the action</li>
                </ul>
                <p><strong>Skill is built through doing, not remembering.</strong></p>
              </section>

              <section>
                <h3>Step 3: Apply the WIPS Method</h3>
                <ul>
                  <li><strong>W – Weak Spot Identification</strong></li>
                  <li><strong>I – Improvement Identification</strong></li>
                  <li><strong>P – Practice</strong></li>
                  <li><strong>S – Scrutiny</strong></li>
                </ul>
              </section>

              <section>
                <h3>🔁 Repeat the Process</h3>
                <p>
                  Move to the next sub-skill and repeat Practice + WIPS
                  until all sub-skills are completed.
                </p>
              </section>

              <section className="final-box">
                Skills are not learned by intelligence.  
                Skills are built by structured repetition.
              </section>
            </div>
          )}

          {activeTab === "short" && (
            <div className="fade-in">
              <h2>How to Practice a Skill for Short-Term Use</h2>

              <section>
                <h3>🎯 Goal</h3>
                <p>
                  Quickly learn only the useful parts of a skill
                  for immediate application.
                </p>
              </section>

              <section>
                <h3>Step 1: Define Your Target</h3>
                <ul>
                  <li>Be clear why you are learning</li>
                  <li>Do not learn the entire skill</li>
                  <li>Select only useful parts</li>
                </ul>
              </section>

              <section className="highlight-box">
                <p><strong>Wrong:</strong> Learn Python in 2 hours</p>
                <p><strong>Correct:</strong> Learn loops to solve problems</p>
              </section>

              <section>
                <h3>Step 2: Practice (15 Minutes Each)</h3>
                <ul>
                  <li>Repeat the concept</li>
                  <li>Try small examples</li>
                  <li>Mistakes are allowed</li>
                  <li>Aim for familiarity, not perfection</li>
                </ul>
              </section>

              <section>
                <h3>Step 3: Combine Everything</h3>
                <p>
                  In the final 15 minutes, combine all parts
                  and solve mixed problems.
                </p>
              </section>

              <section>
                <h3>🔁 Feedback Loop</h3>
                <ul>
                  <li>What was confusing?</li>
                  <li>Where did you make mistakes?</li>
                  <li>Which part feels weak?</li>
                </ul>
              </section>

              <section className="final-box">
                Short-term learning is focused usefulness — not mastery.
              </section>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Skill;
