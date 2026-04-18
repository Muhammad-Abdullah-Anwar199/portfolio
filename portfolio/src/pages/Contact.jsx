import "../pages/Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Me</h1>

      <div className="contact-container">

        <div className="contact-item">
          <span className="contact-label">Phone</span>
          <span className="contact-value">0331-7672726</span>
        </div>

        <div className="contact-item">
          <span className="contact-label">Email</span>
          <span className="contact-value">az912706@gmail.com</span>
        </div>

        <div className="contact-item">
          <span className="contact-label">Address</span>
          <span className="contact-value">Johar Town, Lahore</span>
        </div>

      </div>
    </div>
  );
}

export default Contact;