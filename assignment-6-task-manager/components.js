
const { Link: ComponentLink, NavLink } = ReactRouterDOM;

function Navbar() {
  return (
    <header className="navbar">
      <h1>📋 Task Manager</h1>

      <nav className="nav-links">
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/tasks">
          All Tasks
        </NavLink>

        <NavLink to="/add">
          Add Task
        </NavLink>
      </nav>
    </header>
  );
}

function PageHeading({ title, description }) {
  return (
    <div className="page-heading">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function StatsCards({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(
    task => task.priority === "High" && !task.completed
  ).length;

  return (
    <div className="stats">
      <div className="stat-card">
        <p>Total Tasks</p>
        <h3>{total}</h3>
      </div>

      <div className="stat-card">
        <p>Completed</p>
        <h3>{completed}</h3>
      </div>

      <div className="stat-card">
        <p>Pending</p>
        <h3>{pending}</h3>
      </div>

      <div className="stat-card">
        <p>High Priority</p>
        <h3>{highPriority}</h3>
      </div>
    </div>
  );
}

function TaskCard({
  task,
  onToggle,
  onDelete
}) {
  return (
    <div className="task-card">
      <div className="task-info">
        <h3>
          {task.title}
          <span className={`priority priority-${task.priority.toLowerCase()}`}>
            {task.priority} Priority
          </span>
        </h3>

        <p>{task.description || "No description provided."}</p>

        <p>Due date: {task.dueDate || "Not set"}</p>

        <span className={`status ${task.completed ? "status-completed" : "status-pending"}`}>
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="task-actions">
        <Link className="action-link primary" to={`/tasks/${task.id}`}>
          View
        </Link>

        <Link className="action-link warning" to={`/edit/${task.id}`}>
          Edit
        </Link>

        <button className="success" onClick={() => onToggle(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button className="danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

function TaskList({
  tasks,
  onToggle,
  onDelete
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Add a new task or change your search and filters.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
