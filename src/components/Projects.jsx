
const projects = [
  {
    title: "Floodify",
    category: "Full Stack / AWS",
    description:
      "A real-time flood monitoring and safety platform designed to monitor flood-affected areas, report incidents and locate nearby shelters and hospitals.",
    technologies: ["React", "Java", "Spring Boot", "MySQL", "AWS", "Docker"],
    github: "https://github.com/Priyankakadam136/Floodify",
  },
  {
    title: "Todo Docker Application",
    category: "Frontend / Docker",
    description:
      "A task management application built with React and a backend connected to MongoDB, containerized using Docker and Docker Compose.",
    technologies: ["React", "JavaScript", "Node.js", "MongoDB", "Docker"],
    github: "https://github.com/Priyankakadam136/todo-docker-app",
  },
  {
    title: "Jenkins WebApp",
    category: "DevOps / CI-CD",
    description:
      "A web application project demonstrating Docker integration and Jenkins-based CI/CD pipeline workflows.",
    technologies: ["React", "Vite", "Docker", "Jenkins", "GitHub"],
    github: "https://github.com/Priyankakadam136/Jenkins-WebApp",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p className="section-subtitle">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects I've developed and worked on.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-category">
              {project.category}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View GitHub Repository →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
