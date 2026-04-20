import kotak from "../../assets/images/partners/kotak.png";
import ICICI from "../../assets/images/partners/icici.png";
import payu from "../../assets/images/partners/payu.png";
import bharat from "../../assets/images/partners/bharat.png";
import indiangas from "../../assets/images/partners/indiangas.png";
import bgas from "../../assets/images/partners/bgas.png";
import hpgas from "../../assets/images/partners/hpgas.jpg";
import sbi from "../../assets/images/partners/sbi.png";   
import { forwardRef } from "react";

const Partners = forwardRef((_props, ref) => {
  return (
    <>
      <section
        id="partners"
        className="partners section"
        ref={ref}
        style={{
          transform: "translateY(30px)",
          transition: "opacity 0.6s, transform 0.6s",
        }}
      >
        <div className="container">
          <h2 className="section-title">Our Partners</h2>

          <div className="partners-categories">
            {/* Banking Partners */}
            <div className="partner-category">
              <div className="category-title">Banking</div>
              <div className="partners-row">
                <div className="partner-item">
                  <img src={bharat} alt="Bharat Bill Pay" />
                  <span>Bharat Bill Pay</span>
                </div>

                <div className="partner-item">
                  <img src={sbi} alt="SBI" />
                  <span>SBI</span>
                </div>

                <div className="partner-item">
                  <img src={kotak} alt="Kotak Bank" />
                  <span>Kotak Bank</span>
                </div>

                <div className="partner-item">
                  <img src={ICICI} alt="ICICI Bank" />
                  <span>ICICI Bank</span>
                </div>

                <div className="partner-item">
                  <img src={payu} alt="PayU Money" />
                  <span>PayU Money</span>
                </div>
              </div>
            </div>

            {/* Gas Partners */}
            <div className="partner-category">
              <div className="category-title">Gas</div>
              <div className="partners-row">
                <div className="partner-item">
                  <img src={indiangas} alt="Indian Gas" />
                  <span>Indian Gas</span>
                </div>

                <div className="partner-item">
                  <img src={bgas} alt="Bharat Gas" />
                  <span>Bharat Gas</span>
                </div>

                <div className="partner-item">
                  <img src={hpgas} alt="HP Gas" />
                  <span>HP Gas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
})

export default Partners;
