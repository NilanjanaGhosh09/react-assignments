function Header() {
  return (
    <header className="header">
      <h1>Nilanjana Ghosh</h1>
      <p>Java Backend Developer | Spring Boot, REST APIs, Machine Learning</p>
    </header>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        Computer Applications graduate with hands-on experience building
        REST APIs in Java (Spring Boot, Spring Data JPA, Hibernate) and
        Python (FastAPI), and applying machine learning to anomaly detection.
        I have built three end-to-end projects with public source code,
        including a Spring Boot API deployed on Render and a Gemini-powered
        Telegram bot. I am seeking an entry-level Java Backend Developer
        or Software Engineer role.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="edu-item">
        <h3>Bachelor of Computer Applications (BCA)</h3>
        <span>Techno India University | 2023 - 2027 | CGPA: 8.39 / 10</span>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-list">
        <span className="skill">Java</span>
        <span className="skill">Python</span>
        <span className="skill">SQL</span>
        <span className="skill">JavaScript</span>
        <span className="skill">Spring Boot</span>
        <span className="skill">Hibernate</span>
        <span className="skill">FastAPI</span>
        <span className="skill">REST APIs</span>
        <span className="skill">React.js</span>
        <span className="skill">HTML/CSS</span>
        <span className="skill">MySQL</span>
        <span className="skill">MongoDB</span>
        <span className="skill">Docker</span>
        <span className="skill">Git & GitHub</span>
        <span className="skill">scikit-learn</span>
        <span className="skill">JUnit 5</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact Information</h2>
      <p>Email: nilanjanaghoshofficial2003@gmail.com</p>
      <p>Phone: +91 8100370073</p>
      <p>Location: Kolkata, West Bengal, India</p>
      <p>
        GitHub: <a href="https://github.com/NilanjanaGhosh09">github.com/NilanjanaGhosh09</a>
      </p>
      <p>
        LinkedIn: <a href="https://linkedin.com/in/nilanjana-ghosh-629939359">linkedin.com/in/nilanjana-ghosh-629939359</a>
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Nilanjana Ghosh. All rights reserved.</p>
    </footer>
  );
}
