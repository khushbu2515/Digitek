import logo from "../assets/images/features/Finreliable digitech.png";

const Header = ({ ScrollTo, refs }) => {
  return (
    <>
      <header>
        <nav>
          <div className="logo-container">
            <img
              src={logo}
              alt="Finreliable Digitech Logo"
              style={{ height: "60px", opacity: 1, transform: "scale(1)" }}
            />
          </div>

          <ul className="nav-links">
            <li><a onClick={() => ScrollTo(refs.heroRef)} style={{ fontSize: "0.95rem" }}>Home</a></li>
            <li><a onClick={() => ScrollTo(refs.serviceRef)} style={{ fontSize: "0.95rem" }}>Services</a></li>
            <li><a onClick={() => ScrollTo(refs.aboutRef)} style={{ fontSize: "0.95rem" }}>About</a></li>
            <li><a onClick={() => ScrollTo(refs.featuresRef)} style={{ fontSize: "0.95rem" }}>Features</a></li>
            <li><a onClick={() => ScrollTo(refs.partnersRef)} style={{ fontSize: "0.95rem" }}>Partners</a></li>
            <li><a onClick={() => ScrollTo(refs.testimonialsRef)} style={{ fontSize: "0.95rem" }}>Testimonials</a></li>
            <li><a onClick={() => ScrollTo(refs.contactRef)} style={{ fontSize: "0.95rem" }}>Contact</a></li>

            <li className="login-dropdown">
              <button
                id="loginDropdownBtn"
                className="login-btn"
                onClick={() => window.location.href = 'https://auth.finreliabledigitk.com/'}
              >
                Login
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
