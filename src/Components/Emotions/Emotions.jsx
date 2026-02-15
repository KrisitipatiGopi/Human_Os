import React from "react";
import "./Emotions.css";

const Emotions = () => {
  return (
    <div className="emotions-container">

      <h1 className="emotions-title">
        Emotional Regulation: How to Handle Anger, Stress, Sorrow & Guilt
      </h1>

      <p className="emotions-intro">
        Emotions are not enemies. <br />
        <strong>They are signals.</strong>
      </p>

      <p className="emotions-intro">
        The goal is not to suppress emotions. <br />
        The goal is to <strong>understand, regulate, and respond wisely.</strong>
      </p>

      {/* ANGER */}
      <section className="emotion-section">
        <h2>1️⃣ How to Control Anger</h2>

        <h3>First Understand:</h3>
        <ul>
          <li>Hurt</li>
          <li>Ego threat</li>
          <li>Unmet expectations</li>
          <li>Feeling disrespected</li>
        </ul>

        <h3>Practical Techniques:</h3>

        <div className="emotion-box">
          <h4>90-Second Rule</h4>
          <p>
            Stay silent for 90 seconds.  
            Breathe slowly.  
            Most emotional surges fade if not fueled.
          </p>
        </div>

        <div className="emotion-box">
          <h4>Delay the Response</h4>
          <p>Say: <em>“Let me think about this.”</em></p>
        </div>

        <div className="emotion-box">
          <h4>Physical Reset</h4>
          <ul>
            <li>Walk for 5 minutes</li>
            <li>Wash your face</li>
            <li>Do pushups</li>
            <li>Drink water</li>
          </ul>
        </div>
      </section>

      {/* STRESS */}
      <section className="emotion-section">
        <h2>2️⃣ How to Manage Stress</h2>

        <h3>First Understand:</h3>
        <ul>
          <li>Overthinking the future</li>
          <li>Lack of control</li>
          <li>Too many unfinished tasks</li>
        </ul>

        <div className="emotion-box">
          <h4>3-Task Rule</h4>
          <p>Write all tasks → pick only 3 → focus only on them.</p>
        </div>

        <div className="emotion-box">
          <h4>5-5-5 Breathing</h4>
          <p>Inhale 5s → Hold 5s → Exhale 5s (repeat 5 times)</p>
        </div>

        <div className="emotion-box">
          <h4>Reduce Input</h4>
          <p>Less social media. Less comparison. Less noise.</p>
        </div>
      </section>

      {/* SORROW */}
      <section className="emotion-section">
        <h2>3️⃣ How to Handle Sorrow</h2>

        <h3>First Understand:</h3>
        <ul>
          <li>Loss</li>
          <li>Disappointment</li>
          <li>Loneliness</li>
        </ul>

        <div className="emotion-box">
          <h4>Allow the Emotion</h4>
          <p>Say: <em>“It’s okay to feel this.”</em></p>
        </div>

        <div className="emotion-box">
          <h4>Write It Out</h4>
          <p>What happened → How you feel → What you learned</p>
        </div>

        <div className="emotion-box">
          <h4>Move Toward People</h4>
          <p>Talk to a trusted friend, family member, or mentor.</p>
        </div>
      </section>

      {/* GUILT */}
      <section className="emotion-section">
        <h2>4️⃣ How to Deal with Guilt</h2>

        <div className="emotion-box">
          <h4>Ask This Question</h4>
          <p>Can I correct this?  
          Yes → Act.  
          No → Learn & let go.</p>
        </div>

        <div className="emotion-box">
          <h4>Identity vs Mistake</h4>
          <p><em>Mistake ≠ Identity</em></p>
        </div>

        <div className="emotion-box">
          <h4>One Lesson Rule</h4>
          <p>Extract one lesson. Apply it. Move forward.</p>
        </div>
      </section>

      {/* CORE RULE */}
      <div className="core-rule">
        Emotion → Pause → Think → Respond
      </div>

      <div className="final-note">
        You are not your anger.  
        You are not your stress.  
        You are the one who can observe them.
      </div>

    </div>
  );
};

export default Emotions;
