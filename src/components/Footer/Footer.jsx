import logo from "../../assets/logo-navbar.png";

const Footer = ({ contact }) => {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <a className="brand-mark footer-brand" href="/" aria-label="Gnovi Cafe home">
            <img src={logo} alt="Gnovi Cafe" />
          </a>
          <p>Italian cafe craft, generous tables, and warm evening service.</p>
        </div>
        <div>
          <h3>Opening Hours</h3>
          {contact.hours?.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p>{contact.phone}</p>
          <p>{contact.email}</p>
          <p>{contact.location}</p>
        </div>
        <div>
          <h3>Social</h3>
          <div className="social-links">
            {contact.socials?.map((social) => (
              <a href="/" key={social}>
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
