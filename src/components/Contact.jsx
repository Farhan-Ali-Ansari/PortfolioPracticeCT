import React, { useRef } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_xxxxxx", // 🔹 Replace with your EmailJS Service ID
        "template_xxxxxx", // 🔹 Replace with your Template ID
        form.current,
        "your_public_key_here" // 🔹 Replace with your Public Key (from Account → API Keys)
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert("❌ Failed to send message. Try again later.");
        }
      );
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>
        <p className="contact-subtitle">
          Let’s collaborate or discuss your next project!
        </p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <div className="form-group">
            <input type="text" name="from_name" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" name="from_email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <p>Email: <a href="mailto:farhanali@example.com">farhanali@example.com</a></p>
          <p>Phone: <a href="tel:+923001234567">+92 300 1234567</a></p>
          <div className="social-links">
            <a href="#" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="#" target="_blank" rel="noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
