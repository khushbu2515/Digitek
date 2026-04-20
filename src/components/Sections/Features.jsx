import { forwardRef } from "react";

import highcommission from "../../assets/images/features/high comission icon copy.png";
import lowcost from "../../assets/images/features/low cost icon copy.png";
import securepayment from "../../assets/images/features/secure payment icon copy.png";
import fastpayment from "../../assets/images/features/fast payment icon copy.png";
import trustpayment from "../../assets/images/features/trust payment icon copy.png";
import support from "../../assets/images/features/24x7 support icon copy.png";

const Features = forwardRef((_props, ref) => {
  return (
    <div
      id="features"
      className="section text-center"
      ref={ref}
      style={{
        transform: "translateY(30px)",
        transition: "opacity 0.6s, transform 0.6s",
      }}
    >
      <div style={{ width: "100%", padding: "40px" }}>
        <div className="section-title">
          <h2>Why choose Finreliable Digitech</h2>
          <p className="section-subtitle">
            Experience the best in digital financial services with our comprehensive
            features
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div className="features-container">
            {/* First Row */}
            <div
              className="first-division"
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <div
                className="feature-box col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={highcommission} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="High Commission" />
                <h3>High Commission</h3>
                <p>Get attractive commission rates on every successful transaction, ensuring profitable partnerships.</p>
              </div>

              <div
                className="feature-box col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={lowcost} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="Low Cost" />
                <h3>Low Cost</h3>
                <p>Always get the most competitive prices with the best rates in the industry.</p>
              </div>

              <div
                className="feature-box col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={securepayment} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="Secure Payment" />
                <h3>100% Secure Payments</h3>
                <p>We do not store any payment information. All transactions are handled by a secure payment gateway.</p>
              </div>
            </div>

            {/* Second Row */}
            <div
              className="second-division"
              style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}
            >
              <div
                className="feature col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={fastpayment} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="Fast Payment" />
                <h3>Fast</h3>
                <p>Get instant processing and quick transactions completed in minutes</p>
              </div>

              <div
                className="feature col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={trustpayment} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="Trust Pay" />
                <h3>Trust Pay</h3>
                <p>100% Payment Protection with easy return policy and guaranteed security.</p>
              </div>

              <div
                className="feature col-md-4"
                style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
              >
                <img src={support} style={{ height: "8em", opacity: 1, transform: "scale(1)" }} alt="24x7 Support" />
                <h3>24X7 Support</h3>
                <p>We're here to help. Have a query and need assistance? Our support team is always available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Features;
