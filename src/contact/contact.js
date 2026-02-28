import "./contact.css";

function Contact() {
  return (
    <div className="contact">
      {/* Contact Image */}
      <img
        className="contact-image"
        src="https://i.ytimg.com/vi/WWYpbTYRoQ4/maxresdefault.jpg"
        alt="Contact"
      />

      {/* Contact Details */}
      <div className="contact-content">
        <h1>Contact Details</h1>
        <p><b>Name:</b> nani.ns</p>
        <p><b>Number:</b> 1111111111</p>
        <p><b>Email:</b> nanins@gmail.com</p>
        <p><b>Qualification:</b> B.Tech</p>
      </div>
    </div>
  );
}

export default Contact;
