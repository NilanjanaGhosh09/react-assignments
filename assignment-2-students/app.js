const studentData = [
  { name: "Aarav Sharma", roll: "BCA2301", department: "Computer Applications", semester: 6, cgpa: 8.4, photo: "https://i.pravatar.cc/150?img=12" },
  { name: "Priya Das", roll: "BCA2302", department: "Computer Applications", semester: 6, cgpa: 9.1, photo: "https://i.pravatar.cc/150?img=47" },
  { name: "Rohan Mehta", roll: "BCA2303", department: "Computer Applications", semester: 6, cgpa: 7.6, photo: "https://i.pravatar.cc/150?img=33" },
  { name: "Sneha Roy", roll: "BCA2304", department: "Computer Applications", semester: 6, cgpa: 8.8, photo: "https://i.pravatar.cc/150?img=45" },
  { name: "Imran Khan", roll: "BCA2305", department: "Computer Applications", semester: 6, cgpa: 7.9, photo: "https://i.pravatar.cc/150?img=15" },
  { name: "Ananya Sen", roll: "BCA2306", department: "Computer Applications", semester: 6, cgpa: 9.4, photo: "https://i.pravatar.cc/150?img=44" }
];

function App() {
  const [order, setOrder] = React.useState("none");

  let students = [...studentData];
  if (order === "high") {
    students.sort((a, b) => b.cgpa - a.cgpa);
  } else if (order === "low") {
    students.sort((a, b) => a.cgpa - b.cgpa);
  }

  return (
    <div>
      <Header />
      <div className="main">
        <div className="sort-bar">
          <h2>Students ({students.length})</h2>
          <div className="sort-buttons">
            <button
              className={order === "high" ? "active" : ""}
              onClick={() => setOrder("high")}
            >
              CGPA: High to Low
            </button>
            <button
              className={order === "low" ? "active" : ""}
              onClick={() => setOrder("low")}
            >
              CGPA: Low to High
            </button>
          </div>
        </div>
        <StudentList students={students} />
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
