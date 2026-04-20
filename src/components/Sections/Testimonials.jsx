import React, { forwardRef } from "react";
import { useInView } from "../../Hooks/useInView";
import { useCountUp } from "../../Hooks/useCountUp";

const Testimonials = forwardRef((_props, sectionRef) => {
  // Rename observer ref to avoid conflict
  const [inViewRef, visible] = useInView({ threshold: 0.1 });

  const activeMerchants = useCountUp(50000, visible);
  const transactionValue = useCountUp(500, visible);
  const transactionsPerMonth = useCountUp(10, visible);
  const citiesCovered = useCountUp(500, visible);

  return (
    <>
      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="testimonials section"
        ref={sectionRef}   // ✅ for scrolling
        style={{
          transform: "translateY(30px)",
          transition: "opacity 0.6s, transform 0.6s",
        }}
      >
        <div className="container">
          <h2 className="section-title" style={{ color: "white" }}>
            What Our Customers Say
          </h2>

          <p
            className="section-subtitle"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            Real experiences from our valued partners and customers
          </p>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                "The onboarding process was smooth and the support team is always available. Highly recommend
                Finreliable Digitech for anyone looking to streamline their payments."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">SM</div>
                <div className="author-info">
                  <h5>Sunita Mehra</h5>
                  <p>Retailer, Pune</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                "I love the fast settlement and transparent commission structure. The platform is easy to use
                and reliable for all my utility payments."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">AK</div>
                <div className="author-info">
                  <h5>Arvind Kumar</h5>
                  <p>Distributor, Lucknow</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                "Finreliable Digitech’s FasTag booking service is quick and hassle-free. My customers are happy
                and so am I!"
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">PS</div>
                <div className="author-info">
                  <h5>Pooja Singh</h5>
                  <p>Agent, Delhi</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                "The insurance and mutual fund options have helped me expand my business. The dashboard is
                intuitive and makes tracking transactions effortless."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">MT</div>
                <div className="author-info">
                  <h5>Manoj Tiwari</h5>
                  <p>Business Owner, Indore</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                "Excellent customer support and a wide range of services. I can manage everything from one
                platform, saving me a lot of time."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">RS</div>
                <div className="author-info">
                  <h5>Rashmi Sinha</h5>
                  <p>Retail Partner, Kolkata</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className="stats section"
        ref={inViewRef}   // ✅ observer only here
        style={{
          transform: "translateY(30px)",
          transition: "opacity 0.6s, transform 0.6s",
        }}
      >
        <div className="container">
          <div className="stats-grid">
            <div className={`stat ${visible ? "visible" : ""}`}>
              <div className="stat-number">{activeMerchants}</div>
              <div className="stat-label">Active Merchants</div>
            </div>

            <div className={`stat ${visible ? "visible" : ""}`}>
              <div className="stat-number">₹{transactionValue} Cr+</div>
              <div className="stat-label">Monthly Transaction Value</div>
            </div>

            <div className={`stat ${visible ? "visible" : ""}`}>
              <div className="stat-number">{transactionsPerMonth} Lakh+</div>
              <div className="stat-label">Transactions Per Month</div>
            </div>

            <div className={`stat ${visible ? "visible" : ""}`}>
              <div className="stat-number">{citiesCovered}+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
});

export default Testimonials;
