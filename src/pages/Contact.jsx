import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  };

  return (
    <main className="page-container">
      <section className="info-card contact-card">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p>Have a question or feedback? Send us a message.</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />

          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>

        {submitted && (
          <p className="success">
            Thank you! Your message has been received in this demo.
          </p>
        )}
      </section>
    </main>
  );
}

export default Contact;
