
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

const STORAGE_KEY = "assignment6Tasks";
const DEFAULT_DUE_DATE = "2026-08-28";

function readTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return JSON.parse(saved);
  } catch (error) {
    console.error("Unable to read saved tasks:", error);
  }

  return [
    {
      id: 1,
      title: "Complete React Assignment",
      description: "Finish the Task Manager assignment.",
      priority: "High",
      category: "Academic",
      raisedAt: new Date().toLocaleString(),
      dueDate: DEFAULT_DUE_DATE,
      status: "Pending"
    },
    {
      id: 2,
      title: "Organise personal schedule",
      description: "Plan tasks for the week.",
      priority: "Medium",
      category: "Personal",
      raisedAt: new Date().toLocaleString(),
      dueDate: DEFAULT_DUE_DATE,
      status: "Closed"
    }
  ];
}

function PageTitle({ title, subtitle }) {
  return (
    <div className="page-title">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/">
        📋 Task Manager
      </Link>

      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks">All Tasks</NavLink>
        <NavLink to="/add">Add Task</NavLink>
        <NavLink to="/completed">Completed</NavLink>
      </nav>
    </header>
  );
}

function Stats({ tasks }) {
  const closed = tasks.filter(t => t.status === "Closed").length;
  const pending = tasks.filter(t => t.status !== "Closed").length;
  const high = tasks.filter(
    t => t.priority === "High" && t.status !== "Closed"
  ).length;

  return (
    <section className="stats">
      <div className="stat">
        <span>Total Tasks</span>
        <strong>{tasks.length}</strong>
      </div>

      <div className="stat">
        <span>Completed</span>
        <strong>{closed}</strong>
      </div>

      <div className="stat">
        <span>Open</span>
        <strong>{pending}</strong>
      </div>

      <div className="stat">
        <span>High Priority</span>
        <strong>{high}</strong>
      </div>
    </section>
  );
}

function TaskCard({ task, onStatus, onDelete }) {
  return (
    <article className="task-card">
      <div className="task-main">
        <div className="task-heading">
          <h3>{task.title}</h3>

          <span className={"pill priority-" + task.priority.toLowerCase()}>
            {task.priority}
          </span>
        </div>

        <p>{task.description || "No description provided."}</p>

        <div className="meta">
          <span>📁 {task.category}</span>
          <span>📅 Due: {task.dueDate || "Not set"}</span>

          <span className={"pill status-" + task.status.toLowerCase()}>
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <Link className="button small blue" to={"/tasks/" + task.id}>
          View
        </Link>

        <Link className="button small amber" to={"/edit/" + task.id}>
          Edit
        </Link>

        <button
          className="button small green"
          onClick={() => onStatus(task.id)}
        >
          {task.status === "Closed" ? "Reopen" : "Complete"}
        </button>

        <button
          className="button small red"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

function TaskCollection({ tasks, onStatus, onDelete }) {
  if (!tasks.length) {
    return (
      <div className="empty">
        <h3>No tasks here</h3>
        <p>Add a task or change your search/filter.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onStatus={onStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

function Dashboard({ tasks, onStatus, onDelete }) {
  return (
    <main className="container">
      <PageTitle
        title="Dashboard"
        subtitle="A simple overview of your tasks and progress."
      />

      <Stats tasks={tasks} />

      <section className="panel">
        <div className="section-heading">
          <h3>Recent Tasks</h3>
          <Link to="/tasks">View all →</Link>
        </div>

        <TaskCollection
          tasks={tasks.slice(0, 4)}
          onStatus={onStatus}
          onDelete={onDelete}
        />

        <Link className="button blue add-shortcut" to="/add">
          + Add a Task
        </Link>
      </section>
    </main>
  );
}

function AllTasks({ tasks, onStatus, onDelete }) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState("All");

  const filtered = tasks.filter(task => {
    const text = (
      task.title + " " + task.description
    ).toLowerCase();

    const matchesText = text.includes(query.toLowerCase());
    const matchesStatus =
      filter === "All" || task.status === filter;

    return matchesText && matchesStatus;
  });

  return (
    <main className="container">
      <PageTitle
        title="All Tasks"
        subtitle="Search, filter, view and manage your tasks."
      />

      <div className="toolbar">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by task title or description..."
        />

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>
      </div>

      <TaskCollection
        tasks={filtered}
        onStatus={onStatus}
        onDelete={onDelete}
      />
    </main>
  );
}

function CompletedTasks({ tasks, onStatus, onDelete }) {
  return (
    <main className="container">
      <PageTitle
        title="Completed Tasks"
        subtitle="Tasks that have been marked as closed."
      />

      <TaskCollection
        tasks={tasks.filter(t => t.status === "Closed")}
        onStatus={onStatus}
        onDelete={onDelete}
      />
    </main>
  );
}

function TaskForm({ existing, onSave }) {
  const navigate = useNavigate();

  const [title, setTitle] = React.useState(existing?.title || "");
  const [description, setDescription] = React.useState(
    existing?.description || ""
  );
  const [priority, setPriority] = React.useState(
    existing?.priority || "Medium"
  );
  const [category, setCategory] = React.useState(
    existing?.category || "Academic"
  );
  const [dueDate, setDueDate] = React.useState(
    existing?.dueDate || DEFAULT_DUE_DATE
  );
  const [status, setStatus] = React.useState(
    existing?.status || "Raised"
  );

  function submit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    onSave({
      id: existing ? existing.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      raisedAt: existing
        ? existing.raisedAt
        : new Date().toLocaleString(),
      dueDate,
      status
    });

    navigate("/tasks");
  }

  return (
    <form className="form-panel" onSubmit={submit}>
      <label>
        Task Header / Title *
        <input
          required
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter task title"
        />
      </label>

      <label>
        Task Description
        <textarea
          rows="4"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe the task"
        />
      </label>

      <div className="form-grid">
        <label>
          Priority
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option>Academic</option>
            <option>Personal</option>
          </select>
        </label>

        <label>
          Due Date
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </label>

        <label>
          Status
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option>Raised</option>
            <option>Pending</option>
            <option>Closed</option>
          </select>
        </label>
      </div>

      {existing && (
        <p className="raised-note">
          Raised Date and Time: {existing.raisedAt}
        </p>
      )}

      <div className="form-actions">
        <button className="button blue" type="submit">
          {existing ? "Save Changes" : "Create Task"}
        </button>

        <button
          className="button grey"
          type="button"
          onClick={() => navigate("/tasks")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function AddTask({ onSave }) {
  return (
    <main className="container">
      <PageTitle
        title="Add Task"
        subtitle="Create a task and fill in its details."
      />

      <TaskForm onSave={onSave} />
    </main>
  );
}

function EditTask({ tasks, onSave }) {
  const { id } = useParams();
  const task = tasks.find(t => String(t.id) === id);

  if (!task) {
    return (
      <main className="container">
        <div className="empty">
          Task not found. <Link to="/tasks">Back to tasks</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <PageTitle
        title="Edit Task"
        subtitle="Update the selected task."
      />

      <TaskForm
        key={task.id}
        existing={task}
        onSave={onSave}
      />
    </main>
  );
}

function TaskDetails({ tasks, onStatus, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(t => String(t.id) === id);

  if (!task) {
    return (
      <main className="container">
        <div className="empty">
          Task not found. <Link to="/tasks">Back to tasks</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <PageTitle
        title="Task Details"
        subtitle="Full information for this task."
      />

      <section className="panel details">
        <h2>{task.title}</h2>
        <p>{task.description || "No description provided."}</p>

        <dl>
          <dt>Priority</dt>
          <dd>{task.priority}</dd>

          <dt>Category</dt>
          <dd>{task.category}</dd>

          <dt>Raised Date and Time</dt>
          <dd>{task.raisedAt}</dd>

          <dt>Due Date</dt>
          <dd>{task.dueDate || "Not set"}</dd>

          <dt>Status</dt>
          <dd>{task.status}</dd>
        </dl>

        <div className="form-actions">
          <Link className="button amber" to={"/edit/" + task.id}>
            Edit
          </Link>

          <button
            className="button green"
            onClick={() => onStatus(task.id)}
          >
            {task.status === "Closed"
              ? "Reopen Task"
              : "Mark Completed"}
          </button>

          <button
            className="button red"
            onClick={() => {
              if (window.confirm("Delete this task?")) {
                onDelete(task.id);
                navigate("/tasks");
              }
            }}
          >
            Delete
          </button>

          <Link className="button grey" to="/tasks">
            Back to Tasks
          </Link>
        </div>
      </section>
    </main>
  );
}

function ProtectedRoute({ children }) {
  const [allowed, setAllowed] = React.useState(
    localStorage.getItem("taskManagerAccess") === "yes"
  );

  if (!allowed) {
    return (
      <main className="container">
        <section className="panel gate">
          <h2>Protected Dashboard</h2>
          <p>
            This is a basic route-protection demonstration
            for Assignment 6.
          </p>

          <button
            className="button blue"
            onClick={() => {
              localStorage.setItem("taskManagerAccess", "yes");
              setAllowed(true);
            }}
          >
            Enter Dashboard
          </button>
        </section>
      </main>
    );
  }

  return children;
}

function App() {
  const [tasks, setTasks] = React.useState(readTasks);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Unable to save tasks:", error);
    }
  }, [tasks]);

  function addTask(task) {
    setTasks(old => [task, ...old]);
  }

  function updateTask(task) {
    setTasks(old =>
      old.map(item => item.id === task.id ? task : item)
    );
  }

  function changeStatus(id) {
    setTasks(old =>
      old.map(task =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Closed"
                ? "Pending"
                : "Closed"
            }
          : task
      )
    );
  }

  function deleteTask(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(old => old.filter(task => task.id !== id));
    }
  }

  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard
                tasks={tasks}
                onStatus={changeStatus}
                onDelete={deleteTask}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <AllTasks
              tasks={tasks}
              onStatus={changeStatus}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="/add"
          element={<AddTask onSave={addTask} />}
        />

        <Route
          path="/completed"
          element={
            <CompletedTasks
              tasks={tasks}
              onStatus={changeStatus}
              onDelete={deleteTask}
            />
          }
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
              onStatus={changeStatus}
              onDelete={id =>
                setTasks(old => old.filter(t => t.id !== id))
              }
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <footer>
        © 2026 Task Manager | React Assignment 6
      </footer>
    </HashRouter>
  );
}

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
