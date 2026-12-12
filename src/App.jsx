import { useEffect, useState } from "react";
import "./App.css";

const titles = [
  "Innovative Data Analyst",
  "Business Analyst",
  "Python Developer",
  "Creative Thinker",
];

function App() {
  const [titleIndex, setTitleIndex] = useState(0);

  // Rotating professional titles
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((current) => (current + 1) % titles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((section) => {
      section.classList.add("reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">SDD.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* HOME SECTION */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>

            <h1>Sri Durga Devi Jinka<span>.</span></h1>

            <div className="animated-title" key={titleIndex}>
              {titles[titleIndex]}
            </div>

            <p className="hero-description">
              Turning ideas into practical solutions through code and data.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-light">
                Explore My Work ↗
              </a>

              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>PYTHON · SQL · DATA ANALYSIS</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section">
          <p className="section-label">01 / ABOUT</p>
          <h2>About Me<span>.</span></h2>

          <p className="about-text">
            I'm a 2026 B.Tech graduate in Computer Science and Engineering
            (Data Science), with an interest in Python development, data
            analysis, and technology.
            <br /><br />
            I enjoy working with data, building practical Python applications,
            and turning ideas into meaningful solutions. Through hands-on
            projects, I've developed experience with Python, SQL, MySQL,
            Pandas, and Streamlit.
            <br /><br />
            I'm continuously exploring new technologies and strengthening
            my technical skills.
          </p>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section">
          <p className="section-label">02 / WHAT I KNOW</p>
          <h2>Skills<span>.</span></h2>

          <h3 className="subheading">Technical Skills</h3>

          <div className="skills-grid">
            <div className="skill-card">
              <h4>Programming</h4>
              <p>Python, SQL</p>
            </div>

            <div className="skill-card">
              <h4>Python Libraries</h4>
              <p>Pandas, NumPy, Matplotlib, Seaborn</p>
            </div>

            <div className="skill-card">
              <h4>Database</h4>
              <p>MySQL</p>
            </div>

            <div className="skill-card">
              <h4>Data Visualization</h4>
              <p>Power BI, Streamlit</p>
            </div>

            <div className="skill-card">
              <h4>Data Analysis</h4>
              <p>EDA, Data Cleaning, Data Visualization</p>
            </div>

            <div className="skill-card">
              <h4>Statistics</h4>
              <p>Advanced Statistics</p>
            </div>

            <div className="skill-card">
              <h3>Business Requirements Documentation</h3>
              <p>BRD</p>
            </div>

            <div className="skill-card">
              <h4>Tools</h4>
              <p>VS Code, Git, GitHub</p>
            </div>
          </div>

          {/* BUSINESS ANALYST SKILLS */}
          <h3 className="subheading">Business Analysis Skills</h3>

          <div className="skills-grid">
            <div className="skill-card">
              <h4>Requirement Analysis</h4>
              <p>Requirement Gathering, Requirement Analysis</p>
            </div>

            <div className="skill-card">
              <h4>Business Process Analysis</h4>
              <p>Process Understanding, Process Improvement</p>
            </div>

            <div className="skill-card">
              <h4>Business Intelligence</h4>
              <p>KPI Analysis, Business Reporting</p>
            </div>

            <div className="skill-card">
              <h4>Stakeholder Communication</h4>
              <p>Communication, Requirement Documentation</p>
            </div>

            <div className="skill-card">
              <h4>Decision Making</h4>
              <p>Data-Driven Decision Making, Problem Solving</p>
            </div>

            <div className="skill-card">
              <h4>Analytical Thinking</h4>
              <p>Trend Analysis, Critical Thinking</p>
            </div>
          </div>

          <h3 className="subheading">Soft Skills</h3>

          <div className="soft-skills">
            {[
              "Analytical Thinking",
              "Team Collaboration",
              "Communication",
              "Problem Solving",
            ].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section">
          <p className="section-label">03 / MY JOURNEY</p>
          <h2>Education<span>.</span></h2>

          <div className="education-card">
            <p className="date">2022 — 2026</p>
            <h3>B.Tech — Computer Science and Engineering</h3>
            <p>Specialization in Data Science</p>
            <p>Chalapathi Institute of Technology</p>
            <p className="grade">CGPA: 9.01</p>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section">
          <p className="section-label">04 / WHAT I'VE BUILT</p>
          <h2>Featured Projects<span>.</span></h2>

          <div className="projects-grid">
            {/* PROJECT 01 */}
            <article className="project-card">
              <p className="project-number">PROJECT 01</p>
              <h3>Superstore Sales Analysis</h3>

              <p className="project-description">
                Analyzed Superstore sales data to identify trends,
                profitability, and meaningful business insights.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Pandas</span>
                <span>Matplotlib</span>
                <span>Seaborn</span>
              </div>

              <a
                href="https://github.com/jinkasridurgadevi88-pixel/Superstore-Sales-Analysis-Python"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </article>

            {/* PROJECT 02 */}
            <article className="project-card">
              <p className="project-number">PROJECT 02</p>
              <h3>SQL Agent</h3>

              <p className="project-description">
                Developed an interactive application that converts supported
                English questions into SQL queries using predefined rules.
                Integrated MySQL and displayed query results in Streamlit.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>MySQL</span>
                <span>SQLAlchemy</span>
                <span>Streamlit</span>
              </div>

              <a
                href="https://github.com/jinkasridurgadevi88-pixel/sql-agent"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </article>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="section">
          <p className="section-label">05 / ACHIEVEMENTS</p>
          <h2>Certifications & Achievements<span>.</span></h2>

          {/* DATA ANALYTICS COURSE DESCRIPTION */}
          <div className="course-description">
            <h3 className="subheading">Data Analytics Training</h3>

            <p className="about-text">
              Successfully completed a Data Analytics course at Innomatics
              Research Labs from July to November 2026. Gained practical
              knowledge of data analysis, data cleaning, data visualization,
              and extracting meaningful insights from data. Developed
              hands-on experience working with analytical tools and applying
              data-driven approaches to solve real-world problems.
            </p>
          </div>

          {/* CERTIFICATION LIST */}
          <div className="cert-list">
            <p>
              Python Silver Badge
              <span> — Innomatics Research Labs</span>
            </p>

            <p>
              SQL Certification
              <span> — CodeChef</span>
            </p>

            <p>
              Power BI Completion
              <span> — Innomatics Research Labs</span>
            </p>

            <p>
              Advanced Statistics Completion
              <span> — Innomatics Research Labs</span>
            </p>

            <p>
              IoT Silver Medal
              <span> — NPTEL</span>
            </p>
          </div>
        </section>

        {/* RESUME SECTION */}
        <section id="resume" className="section resume-section">
          <p className="section-label">06 / MY RESUME</p>
          <h2>Resume<span>.</span></h2>

          <p>
            My professional journey, technical skills, and project experience
            in one place.
          </p>

          <div className="hero-buttons">
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              View Resume ↗
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Sri_Durga_Devi_Jinka_Resume.pdf"
              className="btn btn-outline"
            >
              Download Resume ↓
            </a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section contact-section">
          <p className="section-label">07 / GET IN TOUCH</p>
          <h2>Let's Connect<span>.</span></h2>

          <p>
            Have an opportunity or project in mind? Feel free to reach out.
          </p>

          <div className="contact-links">
            <a href="mailto:jinkasridurgadevi88@gmail.com">
              Email ↗
            </a>

            <a
              href="https://github.com/jinkasridurgadevi88-pixel"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/devi-jinka-41a518386"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Sri Durga Devi Jinka</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;