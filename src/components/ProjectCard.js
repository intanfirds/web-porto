import React from "react";
import PropTypes from "prop-types";

const ProjectCard = ({ project }) => {
  return (
    <div
      className="glass glass-hover project-card"
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(100, 255, 218, 0.08)",
        }}
      >
        <img src={project.image} alt={project.title} className="project-card-img" />
        <div
          style={{
            position: "absolute",
            top: "0.85rem",
            right: "0.85rem",
            background: "rgba(10, 25, 47, 0.88)",
            backdropFilter: "blur(6px)",
            border: "1px solid var(--green-border)",
            color: "var(--green)",
            padding: "0.28rem 0.7rem",
            borderRadius: "999px",
            fontSize: "0.7rem",
            fontWeight: "600",
            fontFamily: "var(--font-mono)",
          }}
        >
          {project.category}
        </div>
      </div>

      <div
        style={{
          padding: "1.5rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {project.period && (
          <span
            style={{
              color: "var(--green)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              marginBottom: "0.45rem",
              display: "block",
            }}
          >
            {project.period}
          </span>
        )}

        <h3
          style={{
            fontSize: "1.22rem",
            marginBottom: "0.75rem",
            color: "var(--lightest-slate)",
            lineHeight: "1.3",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            color: "var(--light-slate)",
            lineHeight: "1.65",
            marginBottom: "1.4rem",
            flex: 1,
            fontSize: "0.92rem",
          }}
        >
          {project.description}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.45rem",
            marginBottom: "1.4rem",
          }}
        >
          {project.technologies.slice(0, 4).map((tech, index) => (
            <span key={index} className="tech-tag" style={{ fontSize: "0.7rem" }}>
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span
              style={{
                color: "var(--slate)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                alignSelf: "center",
                paddingLeft: "0.2rem",
              }}
            >
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: "0.85rem",
            marginTop: "auto",
          }}
        >
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
              style={{
                padding: "0.65rem 1rem",
                fontSize: "0.8rem",
                flex: 1,
              }}
            >
              View Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-btn"
              style={{
                padding: "0.65rem 1rem",
                fontSize: "0.8rem",
                flex: 1,
              }}
            >
              <span>{project.liveLabel || "Live Demo"}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    githubUrl: PropTypes.string,
    liveUrl: PropTypes.string,
    liveLabel: PropTypes.string,
    category: PropTypes.string.isRequired,
    featured: PropTypes.bool,
    period: PropTypes.string,
  }).isRequired,
};

export default ProjectCard;
