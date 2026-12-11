const projects = [
  {
    title: "Kavach – Real-Time UPI Payment Fraud Guard",
    date: "September 2026",
    tech: "Python, FastAPI, scikit-learn, Isolation Forest, pandas, joblib",
    links: [{ label: "github.com/NilanjanaGhosh09/kavach-upi-fraud-guard", url: "https://github.com/NilanjanaGhosh09/kavach-upi-fraud-guard" }],
    points: [
      "Built a FastAPI service that scores each payment from 0 to 100 and returns an ALLOW, REVIEW or BLOCK decision with plain-language reasons.",
      "Trained an unsupervised Isolation Forest model on 10,000 synthetic payment records (200 labelled fraud) to learn normal transaction behavior.",
      "Blocked 60 of 60 fraud cases (100% recall) on a hold-out test set while routing about 14% of payments to human review.",
      "Created a review dashboard with Approve and Reject actions that logs every decision to CSV for future model retraining.",
      "Wrote a benchmark script to measure API response speed."
    ]
  },
  {
    title: "PlacementPilot – Student Placement Management API",
    date: "2026",
    tech: "Java 17, Spring Boot, Spring Data JPA, Hibernate, MariaDB/MySQL, H2, Maven, Docker",
    links: [{ label: "github.com/NilanjanaGhosh09/placementpilot", url: "https://github.com/NilanjanaGhosh09/placementpilot" }],
    points: [
      "Developed a REST API with 7 endpoints to manage students, companies and job applications, including application status updates (APPLIED, SHORTLISTED, SELECTED).",
      "Structured the code in layers (controllers, models, repositories) using Spring Data JPA and Hibernate for persistence on MariaDB/MySQL.",
      "Containerized the app with a multi-stage Docker build and deployed it to Render, using environment variables to switch to an in-memory H2 database for the public demo.",
      "Verified the live service end to end by creating and retrieving records through POST and GET requests."
    ]
  },
  {
    title: "CareerAgent – AI Job Search Assistant (Telegram Bot)",
    date: "2026",
    tech: "Python, Google Gemini API, Telegram Bot API, REST",
    links: [
      { label: "Source: github.com/NilanjanaGhosh09/careeragent", url: "https://github.com/NilanjanaGhosh09/careeragent" },
      { label: "Bot: t.me/nil_careeragent_bot", url: "https://t.me/nil_careeragent_bot" }
    ],
    points: [
      "Built a Telegram bot with 10 commands that helps students and freshers in India cold-email startup founders.",
      "Sends an uploaded CV (PDF) to the Gemini API to build a user profile, then generates personalized cold emails, interview practice questions and matching startup suggestions.",
      "Added a startup tracker with status updates and follow-up reminders.",
      "Added privacy controls: a /reset command deletes stored user data, and API keys are read from environment variables."
    ]
  }
];

const certifications = [
  { name: "Natural Language Processing (NLP) and Text Mining Tutorial for Beginners – Simplilearn", date: "November 2026" },
  { name: "Introduction to Generative AI Studio – Simplilearn", date: "November 2026" },
  { name: "CS250: Python for Data Science – Saylor University (IACET accredited)", date: "October 2026", detail: "Grade: 81.78% | 67 hours: data analysis, NumPy, Pandas, machine learning foundations" },
  { name: "CS406: Information Security – Saylor University (IACET accredited)", date: "October 2026", detail: "Grade: 91.84% | 46 hours: network security, cryptography basics, access management" }
];

const skillGroups = [
  { label: "Languages", items: "Java, Python, SQL, C, JavaScript, C++" },
  { label: "Backend and Frameworks", items: "Spring Boot, Spring MVC, Spring Data JPA, Hibernate, FastAPI, REST APIs, Maven, Microservices" },
  { label: "Frontend", items: "React.js, HTML/CSS" },
  { label: "Machine Learning and Data", items: "scikit-learn, Isolation Forest, anomaly detection, pandas, NumPy, joblib, Google Gemini API, PyTorch" },
  { label: "Databases", items: "MySQL, MariaDB, H2, relational schema design, CRUD operations, PostgreSQL, MongoDB" },
  { label: "Testing", items: "JUnit 5, Mockito" },
  { label: "Tools and Deployment", items: "Git, GitHub, Docker, Render, Telegram Bot API, Linux, Postman, AWS (EC2, S3), GitHub Actions" },
  { label: "Coursework", items: "Data Structures and Algorithms, Database Management Systems, Object-Oriented Programming, Operating Systems, Computer Networks, Software Engineering, Design Patterns" },
  { label: "Soft Skills", items: "Problem Solving, Communication, Teamwork, Time Management, Adaptability, Analytical Thinking" }
];

function Header() {
  return (
    <header className="header">
      <h1>Nilanjana Ghosh</h1>
      <p>Java Backend Developer | Spring Boot, REST APIs, Machine Learning</p>
      <p className="header-small">Kolkata, West Bengal, India</p>
    </header>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="#about">Summary</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>Professional Summary</h2>
      <p>
        Computer Applications graduate (BCA, CGPA 8.39/10) with hands-on experience
        building REST APIs in Java (Spring Boot, Spring Data JPA, Hibernate) and
        Python (FastAPI), and applying machine learning (scikit-learn, Isolation
        Forest) to anomaly detection. Built three end-to-end projects with public
        source code, including a Spring Boot API deployed on Render and a
        Gemini-powered Telegram bot. Strong foundation in data structures and
        algorithms, OOP, and DBMS. Seeking an entry-level Java Backend Developer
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
        <h3>Techno India University</h3>
        <p>Bachelor of Computer Applications (BCA)</p>
        <span>2023 – 2027 | CGPA: 8.39 / 10.0</span>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="project">
      <div className="project-head">
        <h3>{project.title}</h3>
        <span className="project-date">{project.date}</span>
      </div>
      <p className="tech">{project.tech}</p>
      <p className="project-links">
        {project.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
      </p>
      <ul>
        {project.points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      {projects.map((p) => (
        <ProjectCard key={p.title} project={p} />
      ))}
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2>Certifications</h2>
      {certifications.map((c) => (
        <div className="cert" key={c.name}>
          <div className="project-head">
            <h3>{c.name}</h3>
            <span className="project-date">{c.date}</span>
          </div>
          {c.detail && <p className="cert-detail">{c.detail}</p>}
        </div>
      ))}
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Technical Skills</h2>
      {skillGroups.map((g) => (
        <p className="skill-row" key={g.label}>
          <strong>{g.label}:</strong> {g.items}
        </p>
      ))}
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
      <p>GitHub: <a href="https://github.com/NilanjanaGhosh09" target="_blank" rel="noreferrer">github.com/NilanjanaGhosh09</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/nilanjana-ghosh-629939359" target="_blank" rel="noreferrer">linkedin.com/in/nilanjana-ghosh-629939359</a></p>
      <p>LeetCode: <a href="https://leetcode.com/u/Nilanjana_Ghosh" target="_blank" rel="noreferrer">leetcode.com/u/Nilanjana_Ghosh</a></p>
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
