export default function Footer({openModal}) {
  return (
    <>  

<footer
  id="footer"
  className="section"
  style={{
    // opacity: 0,
    transform: "translateY(30px)",
    transition: "opacity 0.6s, transform 0.6s",
  }}
>
  <div className="footer-content">
    <div className="footer-section">
      <h4>About Finreliable Digitech</h4>
      <p>
        Empowering India with accessible digital financial services. Your trusted
        partner for all financial needs, bringing innovation and reliability to
        every transaction.
      </p>
    </div>

    <div className="footer-section">
      <h4>Quick Links</h4>
      <ul>
        <li>
          <a
            // href="https://www.finreliabledigitk.com/#"
            className="policy-link"
            onClick={() => openModal("Terms & Conditions", "https://clf.finkeda.com/resources/digitk/Digitk_Terms_Conditions.html")}
            data-title="Terms & Conditions"
            // data-url="https://clf.finkeda.com/resources/digitk/Digitk_Terms_Conditions.html"
          >
            Terms & Conditions
          </a>
        </li>

        <li>
          <a
            // href="https://www.finreliabledigitk.com/#"
            className="policy-link"
              onClick={() => openModal("Privacy Policy", "https://clf.finkeda.com/resources/digitk/Digitk_Privacy_Policy.html")}
            data-title="Privacy Policy"
            // data-url="https://clf.finkeda.com/resources/digitk/Digitk_Privacy_Policy.html"
          >
            Privacy Policy
          </a>
        </li>

        <li>
          <a
            // href="https://www.finreliabledigitk.com/#"
            className="policy-link"
             onClick={() => openModal("Delivery Policy", "https://clf.finkeda.com/resources/digitk/Digitk_Delivery_Policy.html")}
            data-title="Delivery Policy"
          //  data-url="https://clf.finkeda.com/resources/digitk/Digitk_Delivery_Policy.html"
          >
            Delivery Policy
          </a>
        </li>

        <li>
          <a
            // href="https://www.finreliabledigitk.com/#"
            className="policy-link"
           onClick={() => openModal("Refund Policy", "https://clf.finkeda.com/resources/digitk/Digitk_Refund_Policy.html")}
            data-title="Refund Policy"
            // data-url="https://clf.finkeda.com/resources/digitk/Digitk_Refund_Policy.html"
          >
            Refund Policy
          </a>
        </li>
      </ul>
    </div>

    <div className="footer-section">
      <h4>Contact Info</h4>
      <ul>
        <li>📧 support@finreliable.com</li>
        <li>📞 806-962-7000</li>
        <li>
          📍 B4 TOWER, UNIT-402, SPAZE ITECH PARK, Sector 49, Gurugram,
          Haryana 122018
        </li>
      </ul>

      {/*
      <div className="social" style={{ marginTop: "20px" }}>
        ...
      </div>
      */}
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 Finreliable Digitech. All rights reserved.</p>
  </div>
</footer>
</>
  );
}

