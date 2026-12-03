
import { ArrowDown, Download } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">HELLO, I'M</p>

        <h1>
          Priyanka <span>Kadam</span>
        </h1>

        <h2>Software Engineer | UI Developer</h2>

        <p className="hero-description">
          I am a Software Engineer with 4+ years of experience
          in frontend development. I enjoy building responsive,
          user-friendly and modern web applications using
          React.js, JavaScript and modern UI technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore My Work
            <ArrowDown size={18} />
          </a>

          <a
            href="/Priyanka-Resume.pdf"
            className="btn secondary-btn"
            target="_blank"
            rel="noreferrer"
          >
            Resume
            <Download size={18} />
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Priyankakadam136"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/priyanka-kadam7/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="profile-circle">
          PK
        </div>
      </div>
    </section>
  );
}

export default Hero;
