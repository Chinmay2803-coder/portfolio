import React, { useState } from "react";
import "./App.css";

const SKILLS = [
  { name: "HTML", level: "Core" },
  { name: "CSS", level: "Core" },
  { name: "JavaScript", level: "Core" },
  { name: "React", level: "Building with" },
  { name: "Git", level: "Daily use" },
  { name: "GitHub", level: "Daily use" },
];

const PROJECTS = [
  {
    title: "Portfolio Website",
    description:
      "This personal portfolio, built with React — designed and developed from scratch to showcase my skills and projects.",
    tags: ["React", "JavaScript", "CSS"],
    link: "https://github.com/Chinmay2803-coder/Assignment-Test-",
  },
];

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

function Header({ active, onNavClick }) {
  const [open, setOpen] = useState(false);

  const handleClick = (section) => {
    onNavClick(section);
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <span className="logo">HM</span>
        <nav className={`nav ${open ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              className={active === link ? "nav-link active" : "nav-link"}
              onClick={() => handleClick(link)}
            >
              {link}
            </button>
          ))}
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

function Hero({ onNavClick }) {
  return (
    <section id="Home" className="section hero">
      <p className="eyebrow">01 — Hello</p>
      
       <h1>

Harshit <span className="accent">Mangela</span>

</h1>
      <p className="role">Student · AI &amp; Machine Learning</p>
      <p className="hero-text">
        Passionate about web development and exploring modern technologies,
        currently complete my 2nd year of Diploma in Artificial Intelligence and
        Machine Learning.
      </p>
      <div className="hero-actions">
        <button className="btn-primary" onClick={() => onNavClick("Projects")}>
          View Projects
        </button>
        <button className="btn-outline" onClick={() => onNavClick("Contact")}>
          Get In Touch
        </button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="About" className="section">
      <p className="eyebrow">02 — About</p>
<h2 >A bit about me</h2>      <p className="about-text">
        I'm a student passionate about web development and learning modern
        technologies. I'm currently studying in my 3rd year of Diploma in
        Artificial Intelligence and Machine Learning, and I enjoy building
        things on the web while sharpening my fundamentals in programming and
        version control.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section id="Skills" className="section">
      <p className="eyebrow">03 — Skills</p>
<h2 >What I work with</h2>      <div className="skills-grid">
        {SKILLS.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-name">{skill.name}</span>
            <span className="skill-level">{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
     
  
    <section id="Projects" className="section">
      <p className="eyebrow">04 — Projects</p>
<h2>Things I've built</h2>
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrefunctionr"
            className="project-card"
            key={project.title}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <span className="project-link">
             View on GitHub →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
      
  

function Contact() {
  return (
    
    <section id="Contact" className="section contact">
      <p className="eyebrow">05 — Contact</p>
<h2>Let's connect</h2>
      <p className="contact-text">
        Have a project in mind, or just want to say hi?
        Reach out below.
      </p>

      <div className="contact-links">
        <a
          href="mailto:harshitmangela071@gmail.com"
          className="contact-card"
        >
          <span className="contact-label">Email</span>
          <span className="contact-value">
            harshitmangela071@gmail.com
          </span>
        </a>

        <a
          href="https://github.com/Chinmay2803-coder/Assignment-Test-"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span className="contact-label">GitHub</span>
          <span className="contact-value">
            View Repository
          </span>
        </a>
      </div>
    </section>
  );
}
  


export default function App() {
  const [active, setActive] = useState("Home");

  const handleNavClick = (section) => {
    setActive(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <Header active={active} onNavClick={handleNavClick} />
      <main>
        <Hero onNavClick={handleNavClick} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Harshit Mangela. Built with React.</p>
      </footer>

      <style>{`
         `}</style>
    </div>
  );
}