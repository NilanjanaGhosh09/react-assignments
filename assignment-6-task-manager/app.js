
const {
  HashRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useParams
} = ReactRouterDOM;

const starterTasks = [
  {
    id: 1,
    title: "Complete React Assignment",
    description: "Finish the React task manager project.",
    dueDate: "2026-12-20",
    priority: "High",
    completed: false
  },
  {
    id: 2,
    title: "Study JavaScript",
    description: "Revise functions, arrays and objects.",
    dueDate: "2026-12-22",
    priority: "Medium",
    completed: false
  },
  {
    id: 3,
    title: "Organise Study Notes",
    description: "Arrange notes for the upcoming exams.",
    dueDate: "2026-12-25",
    priority: "Low",
    completed: true
  }
];

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem("assignment6Tasks");

    if (savedTasks !== null) {
      return JSON.parse(savedTasks);
    }
  } catch (error) {
    console.error("Could not load saved tasks:", error);
  }

  return starterTasks;
}

function Dashboard({ tasks, onToggle, onDelete }) {
  const recentTasks = [...tasks].slice(0, 3);

  return (
    <main className="container">
      <PageHeading
        title="Dashboard"
        description="Welcome to your personal task manager. Organise your work and track your progress."
      />

      <StatsCards tasks={tasks} />

      <section className="panel">
        <h3>Recent Tasks</h3>

        <TaskList
          tasks={recentTasks}
          onToggle={onToggle}
          onDelete={onDelete}
        />

        <div style={{ marginTop: "18px" }}>
          <Link to="/tasks" className="action-link primary">
            View All Tasks
          </Link>

          <Link
            to="/add"
            className="action-link success"
            style={{ marginLeft: "10px" }}
          >
            + Add New Task
          </Link>
        </div>
      </section>
    </main>
  );
}

function AllTasks({ tasks, onToggle, onDelete }) {
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("All");

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="container">
      <PageHeading
        title="All Tasks"
        description="Search, filter and manage all your tasks."
      />

      <div className="toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search tasks by title or description..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />

        <select
          className="filter-select"
          value={filter}
          onChange={event => setFilter(event.target.value)}
        >
          <option value="All">All Tasks</option>
          <option value="Pending">Pending Tasks</option>
          <option value="Completed">Completed Tasks</option>
        </select>
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </main>
  );
}

function TaskForm({ initialTask, onSave }) {
  const navigate = useNavigate();

  const [title, setTitle] = React.useState(
    initialTask ? initialTask.title : ""
  );

  const [description, setDescription] = React.useState(
    initialTask ? initialTask.description : ""
  );

  const [dueDate, setDueDate] = React.useState(
    initialTask ? initialTask.dueDate : ""
  );

  const [priority, setPriority] = React.useState(
    initialTask ? initialTask.priority : "Medium"
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onSave({
      id: initialTask ? initialTask.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      completed: initialTask ? initialTask.completed : false
    });

    navigate("/tasks");
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title">Task Title *</label>

        <input
          id="task-title"
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={event => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-description">Description</label>

        <textarea
          id="task-description"
          placeholder="Enter task description"
          value={description}
          onChange={event => setDescription(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-date">Due Date</label>

        <input
          id="task-date"
          type="date"
          value={dueDate}
          onChange={event => setDueDate(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-priority">Priority</label>

        <select
          id="task-priority"
          value={priority}
          onChange={event => setPriority(event.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary">
          {initialTask ? "Update Task" : "Create Task"}
        </button>

        <button
          type="button"
          className="secondary"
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
      <PageHeading
        title="Add New Task"
        description="Fill in the details below to create a new task."
      />

      <TaskForm onSave={onSave} />
    </main>
  );
}

function EditTask({ tasks, onSave }) {
  const { id } = useParams();

  const task = tasks.find(item => String(item.id) === id);

  if (!task) {
    return (
      <main className="container">
        <div className="empty-state">
          <h3>Task not found</h3>
          <Link to="/tasks" className="action-link primary">
            Back to Tasks
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <PageHeading
        title="Edit Task"
        description="Update the details of your selected task."
      />

      <TaskForm
        key={task.id}
        initialTask={task}
        onSave={onSave}
      />
    </main>
  );
}

function TaskDetails({ tasks, onToggle, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(item => String(item.id) === id);

  if (!task) {
    return (
      <main className="container">
        <div className="empty-state">
          <h3>Task not found</h3>
          <Link to="/tasks" className="action-link primary">
            Back to Tasks
          </Link>
        </div>
      </main>
    );
  }

  function handleDelete() {
    onDelete(task.id);
    navigate("/tasks");
  }

  return (
    <main className="container">
      <PageHeading
        title="Task Details"
        description="View the complete information about this task."
      />

      <section className="panel">
        <h2>{task.title}</h2>

        <div className="detail-line">
          <strong>Description:</strong>{" "}
          {task.description || "No description provided."}
        </div>

        <div className="detail-line">
          <strong>Due Date:</strong>{" "}
          {task.dueDate || "Not set"}
        </div>

        <div className="detail-line">
          <strong>Priority:</strong> {task.priority}
        </div>

        <div className="detail-line">
          <strong>Status:</strong>{" "}
          {task.completed ? "Completed" : "Pending"}
        </div>

        <div className="form-actions" style={{ marginTop: "20px" }}>
          <button
            className="success"
            onClick={() => onToggle(task.id)}
          >
            {task.completed ? "Mark as Pending" : "Mark as Completed"}
          </button>

          <button
            className="warning"
            onClick={() => navigate(`/edit/${task.id}`)}
          >
            Edit Task
          </button>

          <button className="danger" onClick={handleDelete}>
            Delete Task
          </button>

          <button
            className="secondary"
            onClick={() => navigate("/tasks")}
          >
            Back
          </button>
        </div>
      </section>
    </main>
  );
}

function App() {
  const [tasks, setTasks] = React.useState(loadTasks);

  React.useEffect(() => {
    localStorage.setItem("assignment6Tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task) {
    setTasks(previousTasks => [task, ...previousTasks]);
  }

  function updateTask(updatedTask) {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  }

  function toggleTask(id) {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (shouldDelete) {
      setTasks(previousTasks =>
        previousTasks.filter(task => task.id !== id)
      );
    }
  }

  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="/tasks"
          element={
            <AllTasks
              tasks={tasks}
              onToggle={toggleTask}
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
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <footer>
        <p>© 2026 Task Manager | React Assignment 6</p>
      </footer>
    </HashRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
