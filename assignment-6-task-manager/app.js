
const {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useNavigate,
  useParams
} = ReactRouterDOM;

const DUE_DATE = "2026-08-28";
const STORAGE_KEY = "assignment6_tasks";
const ACCESS_KEY = "assignment6_access";

// Read saved tasks from Local Storage
function readTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error reading tasks:", error);
    return [];
  }
}

// Navigation bar
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Task Manager</Link>

      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/add">Add Task</NavLink>
        <NavLink to="/completed">Completed Tasks</NavLink>
      </nav>
    </header>
  );
}

// Page heading
function PageHeading({ title, description }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

// Individual task card
function TaskCard({ task, onStatusChange, onDelete }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={"priority " + task.priority.toLowerCase()}>
          {task.priority} Priority
        </span>
        <span className="category">{task.category}</span>
      </div>

      <h3>
        <Link to={"/tasks/" + task.id}>{task.title}</Link>
      </h3>

      <p>{task.description}</p>

      <div className="task-meta">
        <span>Status: {task.status}</span>
        <span>Due: 28 Aug 2026</span>
      </div>

      <div className="task-actions">
        <Link className="button secondary" to={"/tasks/" + task.id}>
          View Details
        </Link>

        {task.status !== "Closed" && (
          <button
            className="button success"
            onClick={() => onStatusChange(task.id, "Closed")}
          >
            Complete
          </button>
        )}

        {task.status === "Closed" && (
          <button
            className="button secondary"
            onClick={() => onStatusChange(task.id, "Pending")}
          >
            Reopen
          </button>
        )}

        <button
          className="button danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

// Reusable task list
function TaskList({ tasks, onStatusChange, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        No tasks found. Add your first task!
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

// Dashboard page
function Dashboard({ tasks, onStatusChange, onDelete }) {
  const total = tasks.length;
  const pending = tasks.filter(
    task => task.status !== "Closed"
  ).length;
  const completed = tasks.filter(
    task => task.status === "Closed"
  ).length;

  return (
    <main className="container">
      <PageHeading
        title="Dashboard"
        description="Welcome! Keep track of your work and stay organised."
      />

      <section className="stats-grid">
        <div className="stat-card">
          <span>Total Tasks</span>
          <strong>{total}</strong>
        </div>

        <div className="stat-card">
          <span>Pending Tasks</span>
          <strong>{pending}</strong>
        </div>

        <div className="stat-card">
          <span>Completed Tasks</span>
          <strong>{completed}</strong>
        </div>
      </section>

      <div className="section-heading">
        <h2>Recent Tasks</h2>
        <Link to="/tasks">View all tasks →</Link>
      </div>

      <TaskList
        tasks={tasks.slice(0, 4)}
        onStatusChange={onStatusChange}
        onDelete={onDelete}
      />
    </main>
  );
}

// All tasks page with search and filters
function AllTasks({ tasks, onStatusChange, onDelete }) {
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("All");
  const [category, setCategory] = React.useState("All");

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || task.status === status;

    const matchesCategory =
      category === "All" || task.category === category;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <main className="container">
      <PageHeading
        title="All Tasks"
        description="Search, filter and manage your tasks."
      />

      <div className="filters">
        <input
          type="search"
          placeholder="Search tasks..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />

        <select
          value={status}
          onChange={event => setStatus(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Raised">Raised</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={category}
          onChange={event => setCategory(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      <TaskList
        tasks={filteredTasks}
        onStatusChange={onStatusChange}
        onDelete={onDelete}
      />
    </main>
  );
}

// Reusable add and edit form
function TaskForm({ initialTask, onSave, heading }) {
  const navigate = useNavigate();

  const [title, setTitle] = React.useState(
    initialTask?.title || ""
  );
  const [description, setDescription] = React.useState(
    initialTask?.description || ""
  );
  const [priority, setPriority] = React.useState(
    initialTask?.priority || "Medium"
  );
  const [category, setCategory] = React.useState(
    initialTask?.category || "Academic"
  );
  const [status, setStatus] = React.useState(
    initialTask?.status || "Raised"
  );

  function handleSubmit(event) {
    event.preventDefault();

    const task = {
      id: initialTask?.id || String(Date.now()),
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      raisedAt: initialTask?.raisedAt || new Date().toLocaleString(),
      dueDate: DUE_DATE,
      status
    };

    onSave(task);
    navigate("/tasks");
  }

  return (
    <main className="container form-container">
      <PageHeading
        title={heading}
        description="Enter the task information below."
      />

      <form className="task-form" onSubmit={handleSubmit}>
        <label>Task Header</label>
        <input
          required
          maxLength="100"
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="Enter task title"
        />

        <label>Task Description</label>
        <textarea
          required
          rows="5"
          value={description}
          onChange={event => setDescription(event.target.value)}
          placeholder="Describe your task"
        />

        <label>Priority</label>
        <select
          value={priority}
          onChange={event => setPriority(event.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Category</label>
        <select
          value={category}
          onChange={event => setCategory(event.target.value)}
        >
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Status</label>
        <select
          value={status}
          onChange={event => setStatus(event.target.value)}
        >
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <label>Due Date</label>
        <input type="text" value="28 August 2026" readOnly />

        <button className="button primary" type="submit">
          Save Task
        </button>

        <Link className="button secondary" to="/tasks">
          Cancel
        </Link>
      </form>
    </main>
  );
}

// Add task page
function AddTask({ onSave }) {
  return (
    <TaskForm
      heading="Add New Task"
      onSave={onSave}
    />
  );
}

// Edit task page
function EditTask({ tasks, onSave }) {
  const { id } = useParams();
  const task = tasks.find(item => item.id === id);

  if (!task) {
    return (
      <main className="container">
        <h2>Task not found.</h2>
        <Link to="/tasks">Back to Tasks</Link>
      </main>
    );
  }

  return (
    <TaskForm
      heading="Edit Task"
      initialTask={task}
      onSave={onSave}
    />
  );
}

// Task details page using URL parameter
function TaskDetails({ tasks, onStatusChange, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(item => item.id === id);

  if (!task) {
    return (
      <main className="container">
        <h2>Task not found.</h2>
        <Link to="/tasks">Back to Tasks</Link>
      </main>
    );
  }

  function removeTask() {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(id);
      navigate("/tasks");
    }
  }

  return (
    <main className="container">
      <PageHeading
        title="Task Details"
        description="Full information about this task."
      />

      <section className="details-card">
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <p><strong>Priority:</strong> {task.priority}</p>
        <p><strong>Category:</strong> {task.category}</p>
        <p><strong>Raised Date and Time:</strong> {task.raisedAt}</p>
        <p><strong>Due Date:</strong> 28 August 2026</p>
        <p><strong>Status:</strong> {task.status}</p>

        <div className="task-actions">
          <Link
            className="button primary"
            to={"/edit/" + task.id}
          >
            Edit Task
          </Link>

          {task.status !== "Closed" && (
            <button
              className="button success"
              onClick={() => onStatusChange(id, "Closed")}
            >
              Mark Completed
            </button>
          )}

          <button
            className="button danger"
            onClick={removeTask}
          >
            Delete Task
          </button>

          <Link className="button secondary" to="/tasks">
            Back
          </Link>
        </div>
      </section>
    </main>
  );
}

// Completed tasks page
function CompletedTasks({ tasks, onStatusChange, onDelete }) {
  const completed = tasks.filter(
    task => task.status === "Closed"
  );

  return (
    <main className="container">
      <PageHeading
        title="Completed Tasks"
        description="All tasks that have been closed."
      />

      <TaskList
        tasks={completed}
        onStatusChange={onStatusChange}
        onDelete={onDelete}
      />
    </main>
  );
}

// Basic protected route
function ProtectedRoute({
  allowed,
  onEnter,
  tasks,
  onStatusChange,
  onDelete
}) {
  if (!allowed) {
    return (
      <main className="container access-page">
        <h1>Dashboard Protected</h1>
        <p>
          This dashboard is protected by a basic access check.
        </p>

        <button
          className="button primary"
          onClick={onEnter}
        >
          Enter Dashboard
        </button>
      </main>
    );
  }

  return (
    <Dashboard
      tasks={tasks}
      onStatusChange={onStatusChange}
      onDelete={onDelete}
    />
  );
}

// Main application
function App() {
  const [tasks, setTasks] = React.useState(readTasks);

  const [allowed, setAllowed] = React.useState(
    localStorage.getItem(ACCESS_KEY) === "yes"
  );

  // Save tasks whenever they change
  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Create task
  function addTask(task) {
    setTasks(previous => [task, ...previous]);
  }

  // Update task
  function updateTask(updatedTask) {
    setTasks(previous =>
      previous.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  }

  // Change task status
  function changeStatus(id, newStatus) {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  // Delete task
  function deleteTask(id) {
    if (window.confirm("Delete this task permanently?")) {
      setTasks(previous =>
        previous.filter(task => task.id !== id)
      );
    }
  }

  // Allow dashboard access
  function enterDashboard() {
    localStorage.setItem(ACCESS_KEY, "yes");
    setAllowed(true);
  }

  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute
              allowed={allowed}
              onEnter={enterDashboard}
              tasks={tasks}
              onStatusChange={changeStatus}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="/tasks"
          element={
            <AllTasks
              tasks={tasks}
              onStatusChange={changeStatus}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="/add"
          element={<AddTask onSave={addTask} />}
        />

        <Route
          path="/edit/:id"
          element={
            <EditTask
              tasks={tasks}
              onSave={updateTask}
            />
          }
        />

        <Route
          path="/tasks/:id"
          element={
            <TaskDetails
              tasks={tasks}
              onStatusChange={changeStatus}
              onDelete={id =>
                setTasks(previous =>
                  previous.filter(task => task.id !== id)
                )
              }
            />
          }
        />

        <Route
          path="/completed"
          element={
            <CompletedTasks
              tasks={tasks}
              onStatusChange={changeStatus}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <footer className="footer">
        React Assignment 6 – Task Manager
      </footer>
    </HashRouter>
  );
}

// Render React application
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(<App />);
