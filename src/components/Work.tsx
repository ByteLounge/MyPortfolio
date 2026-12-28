import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { PORTFOLIO } from "../data/portfolioData";
import { FiArrowUpRight } from "react-icons/fi";

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <span className="work-subtitle">LATEST WORK</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
        </div>

        {/* Sticky Overlapping Cards Stack (inspired by trushaneogi.com) */}
        <div className="work-stack">
          {PORTFOLIO.projects.map((project, index) => (
            <div
              className="work-stack-item"
              key={index}
              style={{
                top: `calc(96px + ${index * 22}px)`,
                zIndex: index + 1,
              }}
            >
              <a
                href={project.link}
                target="_blank"
                data-cursor="disable"
                rel="noopener noreferrer"
                className="work-stack-card"
              >
                <div className="work-card-content">
                  <div className="work-card-top">
                    <span className="work-index serif-italic">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="work-category">{project.category}</span>
                  </div>

                  <div className="work-card-body">
                    <h3>{project.title}</h3>
                    {"description" in project && project.description && (
                      <p className="work-description">{project.description}</p>
                    )}
                    <div className="work-tags">
                      {project.tools
                        .split(",")
                        .map((tool) => tool.trim())
                        .filter(Boolean)
                        .map((tool, idx) => (
                          <span key={idx} className="work-tag">
                            {tool}
                          </span>
                        ))}
                    </div>
                  </div>

                  <div className="work-card-action">
                    <span>View on GitHub</span>
                    <FiArrowUpRight className="work-action-arrow" />
                  </div>
                </div>

                <div className="work-image-wrapper">
                  <WorkImage image={project.image} alt={project.title} />
                </div>
              </a>
            </div>
          ))}
        </div>

        <div className="work-more">
          <a
            href={PORTFOLIO.urls.moreProjects}
            target="_blank"
            data-cursor="disable"
            rel="noopener noreferrer"
          >
            <span>View All on GitHub</span>
            <FiArrowUpRight className="view-more-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
