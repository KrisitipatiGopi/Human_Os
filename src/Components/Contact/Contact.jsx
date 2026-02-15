import React from "react";

import "./Contact.css"

const Contact = () => {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>

      <p className="contact-intro">
        Growth begins with a conversation.  
        If you have a question, an idea, or simply want to start your learning journey,
        feel free to reach out.
      </p>

      <div className="contact-wrapper">
        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            📧 <strong>Email:</strong> aaddanki627@email.com
          </p>
          <p>
            📞 <strong>Phone:</strong> +91 8919468353
          </p>
          <p>
            🌐 <strong>Location:</strong> India
          </p>

        </div>

        {/* Contact Form */}
      </div>
    </div>
  );
};

export default Contact;
