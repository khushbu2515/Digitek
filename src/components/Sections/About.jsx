import { forwardRef } from "react";
import aboutImage from "../../assets/images/features/about us copy.png";

const About = forwardRef((_props, ref) => {
  return (
    <section
      id="about"
    ref={ref}
      className="section"
      style={{
        transform: "translateY(30px)",
        transition: "opacity 0.6s, transform 0.6s",
      }}
    >
      <div className="about-container">
        <div
          className="row"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "40px",
          }}
        >
          <div
            className="col-xs-6 col-md-5"
            style={{ maxWidth: "48%", paddingTop: "5%" }}
          >
            <img
              src={aboutImage}
              className="img-responsive"
              alt="About Finreliable Digitech"
              style={{
                width: "100%",
                height: "auto",
                marginTop: "10px",
                borderRadius: "15px",
                opacity: 1,
                transform: "scale(1)",
              }}
            />
          </div>

          <div
            className="col-xs-6 col-md-6"
            style={{ maxWidth: "60%" }}
          >
            <div className="about-text">
              <h2 style={{ fontSize: "2rem" }}>About Us</h2>

              <p style={{ fontSize: "0.95rem" }}>
                At Finreliable Digitech, we are dedicated to reshaping the
                payment ecosystem with our innovative digital payment solutions,
                designed specifically for businesses and fleets. Our platform
                simplifies complex financial transactions, making them more secure,
                efficient, and user-friendly. With a deep focus on improving
                operational efficiency, we offer cutting-edge solutions that cater
                to the unique needs of various industries.
              </p>

              <p style={{ fontSize: "0.95rem" }}>
                As a trusted provider of FASTag solutions, we specialize in toll
                payment processing, enabling businesses to effortlessly manage their
                payment operations across regions, including remote areas. By
                leveraging advanced technology, we ensure that each transaction is
                processed securely and reliably, fostering trust and transparency.
              </p>

              <p style={{ fontSize: "0.95rem" }}>
                Our mission is to empower businesses by reducing administrative
                burdens, enhancing financial operations, and delivering a seamless
                experience. Whether you're a fleet owner, business partner, or
                authorized agent, Finreliable Digitech's solutions allow you to focus
                on your core operations while we handle the complexities of toll
                payments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default About;