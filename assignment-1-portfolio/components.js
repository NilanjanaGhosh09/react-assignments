function Header() {
  return (
    <header className="header">
      <h1>Nilanjana Ghosh</h1>
      <p>Student | Aspiring Web Developer</p>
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
        Hello! I am a student who loves learning new technologies.
        I am currently learning React and building small projects
        to improve my web development skills.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="edu-item">
        <h3>B.Tech / B.Sc (Your Course Name)</h3>
        <span>Your College Name | 2023 - 2027</span>
      </div>
      <div className="edu-item">
        <h3>Higher Secondary (Class 12)</h3>
        <span>Your School Name | 2023</span>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-list">
        <span className="skill">HTML</span>
        <span className="skill">CSS</span>
        <span className="skill">JavaScript</span>
        <span className="skill">React</span>
        <span className="skill">Git & GitHub</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact Information</h2>
      <p>Email: yourname@example.com</p>
      <p>Phone: +91 00000 00000</p>
      <p>Location: Kolkata, West Bengal</p>
      <p>GitHub: github.com/NilanjanaGhosh09</p>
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
