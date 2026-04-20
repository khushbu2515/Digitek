import { forwardRef, useState } from "react";
const Contact = forwardRef((_props, ref) => {
//   const handleSubmit = (e) => {
//     e.preventDefault(); // stop page reload

//     const formData = new FormData(e.target);

//     const data = {
//       name: formData.get("name"),
//       email: formData.get("email"),
//       phone: formData.get("phone"),
//       company: formData.get("company"),
//       message: formData.get("message"),
//     };

//     console.log("Form Data:", data);

//     // Optional: reset form after submit
//     e.target.reset();
//   };

const [formData, setFromData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
});

const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFromData((prevData) => ({
    ...prevData,
    [name]: value
  }));
};

const handleSubmit = (e) => {
  e.preventDefault();
  const { name} = formData;

  alert(`Thank you, ${name}! Your message has been sent successfully.`);
  // Reset form after submission
  setFromData({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
};


  return (
    <>
      <section
        id="getintouch"
        className="section"
        ref={ref}
        style={{
        //   opacity: 0,
          transform: "translateY(30px)",
          transition: "opacity 0.6s, transform 0.6s",
        }}
      >
        <div className="container">
          <div className="info-side">
            <h2>Get In Touch</h2>
            <p>
              Ready to transform your financial services experience? Contact us today and let's discuss how we can
              help your business grow.
            </p>
          </div>

          <div className="form-side">
            <form name="sentMessage" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="Your Email"
                    onChange={handleInputChange}
                    value={formData.email}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="form-control"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group textbox">
                <textarea
                  name="message"
                  id="message"
                  className="form-control"
                  rows={4}
                  placeholder="Tell us about your requirements"
                  value={formData.message}
                  required
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button type="submit" className="btn-custom">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
});

export default Contact;
