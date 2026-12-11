function SearchFilter({
  departments,
  searchText,
  onSearchChange,
  deptFilter,
  onDeptChange,
}) {
  return (
    <div className="card filters">
      <input
        type="text"
        placeholder="🔍 Search by name or employee ID"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select value={deptFilter} onChange={(e) => onDeptChange(e.target.value)}>
        <option value="All">All Departments</option>
        {departments.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
