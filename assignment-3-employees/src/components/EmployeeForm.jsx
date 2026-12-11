import { useState } from "react";

const emptyForm = {
  name: "",
  empId: "",
  department: "",
  gender: "",
  phone: "",
  localAddress: "",
  permanentAddress: "",
};

function EmployeeForm({ departments, editingEmployee, onSave, onCancel }) {
  const [formData, setFormData] = useState(editingEmployee || emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    const errorMessage = onSave(formData);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    setError("");
    setFormData(emptyForm);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>

      <div className="grid">
        <input name="name" placeholder="Name" value={formData.name}
               onChange={handleChange} required />

        <input name="empId" placeholder="Employee ID (e.g. EMP003)"
               value={formData.empId} onChange={handleChange} required />

        <select name="department" value={formData.department}
                onChange={handleChange} required>
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select name="gender" value={formData.gender}
                onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="phone" placeholder="Phone (10 digits)"
               value={formData.phone} onChange={handleChange} required />

        <input name="localAddress" placeholder="Local Address"
               value={formData.localAddress} onChange={handleChange} required />

        <input name="permanentAddress" placeholder="Permanent Address"
               value={formData.permanentAddress} onChange={handleChange} required />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="buttons">
        <button type="submit" className="btn primary">
          {editingEmployee ? "Update" : "Add Employee"}
        </button>
        {editingEmployee && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;
