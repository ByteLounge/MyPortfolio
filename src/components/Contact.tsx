import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { PORTFOLIO } from "../data/portfolioData";

const Contact = () => {
  const firstName = PORTFOLIO.person.name.split(" ")[0];

  return (
    <footer className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-top">
          <div className="contact-heading-group">
            <span className="contact-eyebrow">GET IN TOUCH</span>
            <h3>
              Let&apos;s build something{" "}
              <span className="serif-italic">meaningful</span>
            </h3>
          </div>
          <div className="contact-status">
            <span className="availability-dot"></span>
            <span>Open to work &amp; collaborations</span>
          </div>
        </div>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Location</h4>
            <p>{PORTFOLIO.person.location}</p>
          </div>
          <div className="contact-box contact-social-box">
            <h4>Social</h4>
            <div className="contact-social-group">
              <a
                href={PORTFOLIO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                GitHub <MdArrowOutward />
              </a>
              <a
                href={PORTFOLIO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                LinkedIn <MdArrowOutward />
              </a>
              <a
                href={PORTFOLIO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Instagram <MdArrowOutward />
              </a>
              <a
                href={PORTFOLIO.links.blogspot}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Blogspot <MdArrowOutward />
              </a>
              <a
                href={PORTFOLIO.links.queenstownLabs}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Queenstown Labs <MdArrowOutward />
              </a>
            </div>
          </div>
          <div className="contact-box contact-copy">
            <h5>
              <MdCopyright /> {new Date().getFullYear()} {PORTFOLIO.person.name}
            </h5>
          </div>
        </div>

        {/* Oversized Architectural Name (inspired by trushaneogi.com) */}
        <div className="footer-wordmark" aria-hidden="true">
          {firstName}
          <span className="serif-italic">.</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
