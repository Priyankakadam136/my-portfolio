
import { Download } from "lucide-react";

function Resume() {
  return (
    <section id="resume" className="section resume-section">
      <div className="resume-content">
        <p className="section-subtitle">MY EXPERIENCE</p>

        <h2>Want to Know More About Me?</h2>

        <p>
          Explore my professional experience, technical
          expertise and projects through my resume.
        </p>

        <a
          href="/Priyanka-Resume.pdf"
          download="Priyanka-Resume.pdf"
          className="btn primary-btn"
        >
          Download Resume
          <Download size={18} />
        </a>
      </div>
    </section>
  );
}

export default Resume;
