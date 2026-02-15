import React from 'react'
import "./Descipline.css"

const Descipline = () => {
  return (
    <div className="disc-wrapper">
      <div className="disc-card">

        <h1 className="disc-title">Simple Discipline System</h1>

        {/* STEP 1 */}
        <section className="disc-section">
          <h2>STEP 1 — Announce Your Goal Clearly</h2>

          <p>Tell your goal to:</p>
          <ul>
            <li>People you care about</li>
            <li>People who doubt you</li>
            <li>At least 8–10 people</li>
          </ul>

          <p>Clearly mention:</p>
          <ul>
            <li>What you will do</li>
            <li>How many days you will do it</li>
            <li>How much time daily</li>
            <li>How you will record proof</li>
          </ul>

          <div className="disc-highlight">
            <strong>Example:</strong>
            <p>
              “I, Abhishek Addanki, will practice 2 C programs daily at
              5:30 AM and 4:30 PM for 90 days,
              and I will record videos as proof.”
            </p>
          </div>

          <p className="disc-note">
            This creates pressure and responsibility.
          </p>
        </section>

        {/* STEP 2 */}
        <section className="disc-section">
          <h2>STEP 2 — Fix Time and Tasks Before Starting</h2>

          <ul>
            <li>Choose fixed time (30 min or 1 hour)</li>
            <li>Decide tasks before starting</li>
            <li>No deciding during work</li>
            <li>No confusion — just execution</li>
          </ul>

          <div className="disc-highlight">
            <strong>Example (30 minutes):</strong>
            <p>15 min → Planning</p>
            <p>15 min → Writing</p>
          </div>
        </section>

        {/* STEP 3 */}
        <section className="disc-section">
          <h2>STEP 3 — Predict Problems & Prepare Solutions</h2>

          <p>Before starting, think:</p>
          <p className="disc-quote">
            “What problems can stop me?”
          </p>

          <div className="disc-highlight">
            <strong>Example:</strong>
            <p>Problem: Power cut → Solution: Keep emergency light</p>
            <p>Problem: Feeling lazy → Solution: 2-minute meditation</p>
          </div>

          <p className="disc-note">
            When problems come, you already know what to do.
          </p>
        </section>

        {/* TEMPLATE */}
        <section className="disc-section disc-template">
          <h2>My Discipline Plan</h2>

          <div className="disc-template-box">
            <p><strong>My Name:</strong> _______</p>

            <h3>STEP 1 — Goal Announcement</h3>
            <p>What I will do: _______</p>
            <p>How many days: _______</p>
            <p>Daily time & duration: _______</p>
            <p>Proof method: _______</p>

            <p className="disc-quote">
              “I, ____, will do ____ every day at ____ for ____ days,
              and I will record proof.”
            </p>

            <h3>STEP 2 — Time Plan</h3>
            <p>Total time: ____ minutes</p>
            <p>Task 1: ____ (__ minutes)</p>
            <p>Task 2: ____ (__ minutes)</p>

            <h3>STEP 3 — Problems & Solutions</h3>
            <p>Problem 1: _______</p>
            <p>Solution: _______</p>
            <p>Problem 2: _______</p>
            <p>Solution: _______</p>
          </div>
        </section>

      </div>
    </div>
  )
}

export default Descipline