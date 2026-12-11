function Header() {
  return (
    <header className="header">
      <h1>Student Information Portal</h1>
      <p>Techno India University</p>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Student Information Portal</p>
    </footer>
  );
}

function StudentCard({ name, roll, department, semester, cgpa, photo }) {
  return (
    <div className="student-card">
      <img src={photo} alt={name} />
      <h3>{name}</h3>
      <p>Roll No: {roll}</p>
      <p>Department: {department}</p>
      <p>Semester: {semester}</p>
      <span className="cgpa">CGPA: {cgpa}</span>
    </div>
  );
}

function StudentList({ students }) {
  return (
    <div className="student-list">
      {students.map((s) => (
        <StudentCard
          key={s.roll}
          name={s.name}
          roll={s.roll}
          department={s.department}
          semester={s.semester}
          cgpa={s.cgpa}
          photo={s.photo}
        />
      ))}
    </div>
  );
}
