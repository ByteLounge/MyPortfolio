import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { PORTFOLIO } from "../data/portfolioData";
import { FiDownload, FiArrowDown } from "react-icons/fi";
import { TbMessage } from "react-icons/tb";

const Landing = ({ children }: PropsWithChildren) => {
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const nameParts = PORTFOLIO.person.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        {/* Left Side / Top Center: Minimal Editorial Hero Card */}
        <div className="hero-profile-card glass-card">
          <div className="hero-top-row">
            <div className="profile-badge">
              <img
                src={PORTFOLIO.person.avatarUrl}
                alt={PORTFOLIO.person.name}
                className="profile-avatar"
                loading="eager"
              />
            </div>
            <div className="status-pill">
              <span className="availability-dot"></span>
              <span>Open to work</span>
            </div>
          </div>

          <div className="hero-text-content">
            <span className="hero-subtitle">{PORTFOLIO.person.title}</span>
            <h1 className="hero-title">
              <span className="hero-first">{firstName}</span>
              {lastName && (
                <span className="serif-italic hero-last"> {lastName}</span>
              )}
            </h1>
            <h2 className="hero-tagline">{PORTFOLIO.person.tagline}</h2>
          </div>

          <div className="hero-actions">
            <a
              href={PORTFOLIO.urls.cvDownload}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              data-cursor="disable"
            >
              <FiDownload /> {PORTFOLIO.person.cvCtaLabel}
            </a>
            <a
              href="#contact"
              onClick={handleContactClick}
              className="btn btn-secondary"
              data-cursor="disable"
            >
              <TbMessage /> {PORTFOLIO.person.contactCtaLabel}
            </a>
          </div>
        </div>

        {/* 3D Model Placeholder Container for Mobile Layout */}
        <div className="mobile-model-container">{children}</div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="mouse-wheel">
            <FiArrowDown className="arrow-down-animate" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
