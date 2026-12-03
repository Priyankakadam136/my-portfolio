
const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "SCSS",
      "Bootstrap",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "VS Code",
      "Responsive Design",
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      "AWS",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Git",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p className="section-subtitle">MY EXPERTISE</p>
        <h2>Technical <span>Skills</span></h2>
        <p>Technologies and tools I work with.</p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
