
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Plus, Search, LayoutDashboard, CheckCircle2, Clock3,
  CircleDot, Trash2, Pencil, CalendarDays, ListTodo,
  X, AlertCircle
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

const emptyForm = {
  title: "",
  description: "",
  status: "Pending",
  priority: "Medium",
  dueDate: ""
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setError("");
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (err) {
      setError("Could not load tasks. Check whether your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(task => task.status === "Pending").length,
    progress: tasks.filter(task => task.status === "In Progress").length,
    completed: tasks.filter(task => task.status === "Completed").length
  }), [tasks]);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = task => {
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
    });
    setEditingId(task._id);
    setShowForm(true);
  };

  const handleSubmit = async event => {
    event.preventDefault();

    try {
      setError("");

      const taskData = {
        ...form,
        dueDate: form.dueDate || null
      };

      if (editingId) {
        await axios.put(`${API}/${editingId}`, taskData);
      } else {
        await axios.post(API, taskData);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save the task.");
    }
  };

  const deleteTask = async id => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      await loadTasks();
    } catch (err) {
      setError("Unable to delete the task.");
    }
  };

  const updateStatus = async (task, status) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate,
        status
      });
      await loadTasks();
    } catch (err) {
      setError("Unable to update task status.");
    }
  };

  const formatDate = date => {
    if (!date) return "No due date";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><ListTodo size={23} /></div>
          <span>TaskFlow</span>
        </div>

        <div className="side-label">WORKSPACE</div>
        <div className="side-link active">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">TF</div>
          <div>
            <strong>TaskFlow User</strong>
            <small>Personal workspace</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>My Dashboard</h1>
            <p className="subtitle">Organize your work and get things done.</p>
          </div>
          <button className="primary-button" onClick={openAddForm}>
            <Plus size={18} /> Add New Task
          </button>
        </header>

        {error && (
          <div className="error-message">
            <AlertCircle size={18} /> {error}
            <button onClick={() => setError("")}><X size={16} /></button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><ListTodo size={21} /></div>
            <p>Total Tasks</p>
            <h2>{stats.total}</h2>
            <small>All your tasks</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange"><Clock3 size={21} /></div>
            <p>Pending</p>
            <h2>{stats.pending}</h2>
            <small>Waiting to start</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><CircleDot size={21} /></div>
            <p>In Progress</p>
            <h2>{stats.progress}</h2>
            <small>Currently working</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 size={21} /></div>
            <p>Completed</p>
            <h2>{stats.completed}</h2>
            <small>Successfully finished</small>
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track all your activities.</p>
            </div>
            <span className="task-count">{filteredTasks.length} tasks</span>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search tasks..."
              />
            </div>

            <select value={filter} onChange={event => setFilter(event.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading your tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><ListTodo size={30} /></div>
              <h3>No tasks found</h3>
              <p>Add a task or change your search and filters.</p>
              <button className="primary-button" onClick={openAddForm}>
                <Plus size={17} /> Create your first task
              </button>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map(task => (
                <article className="task-card" key={task._id}>
                  <div className="task-main">
                    <div className="task-title-row">
                      <h3>{task.title}</h3>
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>
                    </div>
                    <p className="task-description">
                      {task.description || "No description provided."}
                    </p>
                    <div className="task-meta">
                      <span><CalendarDays size={15} /> {formatDate(task.dueDate)}</span>
                      <span className={`status-dot ${task.status.toLowerCase().replace(" ", "-")}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>

                  <div className="task-actions">
                    <select
                      aria-label="Change task status"
                      value={task.status}
                      onChange={event => updateStatus(task, event.target.value)}
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <button title="Edit task" onClick={() => openEditForm(task)}>
                      <Pencil size={17} />
                    </button>
                    <button className="delete-button" title="Delete task" onClick={() => deleteTask(task._id)}>
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="task-modal" onClick={event => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>
                <p>Fill in the details below.</p>
              </div>
              <button className="close-button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Task Title *</label>
              <input
                required
                maxLength="100"
                value={form.title}
                onChange={event => setForm({ ...form, title: event.target.value })}
                placeholder="Enter task title"
              />

              <label>Description</label>
              <textarea
                maxLength="500"
                value={form.description}
                onChange={event => setForm({ ...form, description: event.target.value })}
                placeholder="Describe your task..."
                rows="3"
              />

              <div className="form-row">
                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={event => setForm({ ...form, status: event.target.value })}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
                <div>
                  <label>Priority</label>
                  <select
                    value={form.priority}
                    onChange={event => setForm({ ...form, priority: event.target.value })}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <label>Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={event => setForm({ ...form, dueDate: event.target.value })}
              />

              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  {editingId ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
