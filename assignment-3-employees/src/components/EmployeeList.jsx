function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return <p className="empty">No employees found.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Emp ID</th>
            <th>Department</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Local Address</th>
            <th>Permanent Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.empId}</td>
              <td>{emp.department}</td>
              <td>{emp.gender}</td>
              <td>{emp.phone}</td>
              <td>{emp.localAddress}</td>
              <td>{emp.permanentAddress}</td>
              <td>
                <button className="btn" onClick={() => onEdit(emp)}>Edit</button>
                <button className="btn danger" onClick={() => onDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
