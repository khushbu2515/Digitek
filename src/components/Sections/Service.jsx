import { forwardRef } from "react";

const Service = forwardRef((_props, ref) => {
  return (
    <section
      id="services"
      className="services section"
      ref={ref}
      style={{
        opacity: 1,
        transform: "translateY(0px)",
        transition: "opacity 0.6s, transform 0.6s",
      }}
    >
      <div className="container">
        <h2 className="section-title" style={{ fontSize: "2rem" }}>
          Our Services
        </h2>

        <p className="section-subtitle" style={{ fontSize: "1rem" }}>
          Comprehensive digital financial solutions designed to simplify your life
        </p>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">💡</div>
              <h3 style={{ fontSize: "1.3rem" }}>Utility Payments</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Pay your electricity, water, gas, and other utility bills
                seamlessly through our secure platform. Quick, convenient, and reliable bill payment solutions at your fingertips.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">🚗</div>
              <h3 style={{ fontSize: "1.3rem" }}>FasTag Booking</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Get your FasTag instantly and enjoy seamless toll payments across
                India. Quick issuance, easy recharge, and complete management of your FasTag account.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">🛡️</div>
              <h3 style={{ fontSize: "1.3rem" }}>Insurance Services</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Comprehensive insurance solutions including life, health, vehicle,
                and general insurance. Compare plans, get instant quotes, and secure your future with trusted partners.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">📈</div>
              <h3 style={{ fontSize: "1.3rem" }}>Mutual Funds</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Start your investment journey with expert-curated mutual fund
                portfolios. SIP investments, lump sum options, and professional advisory services for wealth creation.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">🎓</div>
              <h3 style={{ fontSize: "1.3rem" }}>Education Payment</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Pay your education fee hassle free with our education fee payment
                service. No need to worry about your tuition fees payments. We got your back!!
              </p>
            </div>
          </div>

          {/* Clickable Service */}
          <div
            className="service-card clickable-service"
            style={{ cursor: "pointer" }}
            onClick={() => {
              window.location.href =
                "https://journeyuat.finreliabledigitk.com?authToken=1&userID=9250211534212057&token=2&hashPan=829335d6679d6f39792746013515d99e04bf76eb8a4b9a0108ef08621e8f4eebc5d83deb65254563faa0deefd59a33059acc3c9318c14fdd49f5c6d702e1f6d5&mobile=6388187807";
            }}
          >
            <div className="service-content">
              <div className="service-icon">⛴️</div>
              <h3 style={{ fontSize: "1.3rem" }}>Ferry Booking</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Book ferry tickets easily and conveniently. Quick booking, instant confirmation, 
                and seamless travel experience across waterways.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-content">
              <div className="service-icon">🏛️</div>
              <h3 style={{ fontSize: "1.3rem" }}>Municipal Tax</h3>
              <p style={{ fontSize: "0.9rem" }}>
                Municipal Tax is a tax collected by a municipal corporation or local government from the residents of a city or town. This tax is used to fund essential public services and facilities needed for the smooth functioning and development of the city.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Service;
