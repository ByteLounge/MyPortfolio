import "./styles/TechMarquee.css";

const ITEMS = [
  "Artificial Intelligence",
  "Full-Stack Engineering",
  "Cloud & FastAPI",
  "React & TypeScript",
  "Machine Learning",
  "Cybersecurity",
  "IoT & Robotics",
  "Product Design",
];

const TechMarquee = () => {
  return (
    <div className="tech-marquee-wrap" aria-hidden="true">
      <div className="tech-marquee-track">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div className="tech-marquee-item" key={idx}>
            <span>{item}</span>
            <span className="tech-marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
