import "./styles/About.css";
import { PORTFOLIO } from "../data/portfolioData";

const METRICS = [
  { value: "20+", label: "Projects Built" },
  { value: "7", label: "Roles & Internships" },
  { value: "2027", label: "BE Computer Eng." },
  { value: "AI & Full-Stack", label: "Core Focus" },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me glass-card">
        <span className="about-subtitle">GET TO KNOW ME</span>
        <h3 className="title">
          About <span className="serif-italic">me</span>
        </h3>
        <p className="para">{PORTFOLIO.person.about}</p>

        {/* Quick-scan recruiter impact metrics */}
        <div className="about-metrics">
          {METRICS.map((item, idx) => (
            <div className="metric-item" key={idx}>
              <span className="metric-value">{item.value}</span>
              <span className="metric-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
