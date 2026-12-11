import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import SearchFilter from "./components/SearchFilter";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

const DEPARTMENTS = [
  "Crop Production",
  "Dairy",
  "Poultry",
  "Irrigation",
  "Machinery",
  "Administration",
];

const initialEmployees = [
  {
    id: 1,
    name: "Ravi Kumar",
    empId: "EMP001",
    department: "Dairy",
    gender: "Male",
    phone: "9876543210",
    localAddress: "Farm Quarters 4, Barasat",
    permanentAddress: "Village Hatgacha, Nadia",
  },
  {
    id: 2,
    name: "Sunita Das",
    empId: "EMP002",
    department: "Crop Production",
    gender: "Female",
    phone: "9123456780",
    localAddress: "Farm Quarters 7, Barasat",
    permanentAddress: "Village Kalna, Burdwan",
  },
];

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");

  // ADD or UPDATE. Returns an error message, or null if all is fine.
  const saveEmployee = (data) => {
    const duplicate = employees.some(
      (e) => e.empId === data.empId && e.id !== data.id
    );
    if (duplicate) return "Employee ID already exists.";

    if (editingEmployee) {
      setEmployees(
        employees.map((e) =>
          e.id === editingEmployee.id ? { ...data, id: editingEmployee.id } : e
        )
      );
      setEditingEmployee(null);
    } else {
      setEmployees([...employees, { ...data, id: Date.now() }]);
    }
    return null;
  };

  // DELETE
  const deleteEmployee = (id) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter((e) => e.id !== id));
      if (editingEmployee && editingEmployee.id === id) setEditingEmployee(null);
    }
  };

  // SEARCH + DEPARTMENT FILTER
  const visibleEmployees = employees.filter((e) => {
    const text = searchText.toLowerCase();
    const matchesSearch =
      e.name.toLowerCase().includes(text) ||
      e.empId.toLowerCase().includes(text);
    const matchesDept = deptFilter === "All" || e.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="container">
      <h1>🌾 Farm Employee Directory</h1>

      <EmployeeForm
        key={editingEmployee ? editingEmployee.id : "new"}
        departments={DEPARTMENTS}
        editingEmployee={editingEmployee}
        onSave={saveEmployee}
        onCancel={() => setEditingEmployee(null)}
      />

      <SearchFilter
        departments={DEPARTMENTS}
        searchText={searchText}
        onSearchChange={setSearchText}
        deptFilter={deptFilter}
        onDeptChange={setDeptFilter}
      />

      <p className="count">
        Showing <strong>{visibleEmployees.length}</strong> of{" "}
        <strong>{employees.length}</strong> employees
      </p>

      <EmployeeList
        employees={visibleEmployees}
        onEdit={setEditingEmployee}
        onDelete={deleteEmployee}
      />
    </div>
  );
}

export default App;
