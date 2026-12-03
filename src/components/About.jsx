
function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Building Digital Experiences That Matter</h3>

          <p>
            I'm a Software Engineer with 4+ years of experience
            in frontend development. My focus is on creating
            responsive, accessible and user-friendly web
            applications.
          </p>

          <p>
            I enjoy working with React.js, JavaScript and
            modern frontend technologies to transform ideas
            into meaningful digital experiences.
          </p>

          <p>
            I also enjoy exploring cloud technologies,
            containerization and CI/CD workflows to understand
            the complete software development lifecycle.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <h3>4+</h3>
            <p>Years of Experience</p>
          </div>

          <div className="stat-card">
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="stat-card">
            <h3>AWS</h3>
            <p>Cloud Technologies</p>
          </div>

          <div className="stat-card">
            <h3>UI</h3>
            <p>User Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
