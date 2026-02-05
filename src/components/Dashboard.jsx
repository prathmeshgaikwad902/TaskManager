import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!user) navigate("/");
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    api.get(`/tasks/${user.id}`)
      .then(res => setTasks(res.data))
      .catch(() => alert("Error fetching tasks"));
  };

  const addTask = async () => {
    if (!title) return;

    await api.post(`/tasks/${user.id}`, { title });
    setTitle("");
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <span className="navbar-brand d-flex align-items-center gap-2">
          {/* Logo */}
          <span
            style={{
              width: "35px",
              height: "35px",
              backgroundColor: "#0d6efd",
              color: "white",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            TM
          </span>
          <span className="fw-bold fs-5">TaskManager</span>
        </span>

        <div className="ms-auto">
          <button className="btn btn-outline-light" onClick={logout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Welcome Section */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 className="fw-semibold">
            Welcome, to this Task Manager Application <span className="text-primary">{user?.name}</span> 👋
          </h4>
          <p className="text-muted">
            Organize your tasks with clarity and confidence, all in one place. Track your progress in real time and stay in control of your daily goals. Prioritize what matters most, reduce stress, and keep your workflow smooth. With better organization comes better focus and higher productivity every day.
          </p>
        </div>

        {/* Add Task Card */}
        <div className="card shadow-sm p-3 mb-4">
          <h5>Add New Task</h5>
          <div className="d-flex gap-2">
            <input
              className="form-control"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTask}>
              Add
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="row">
          {tasks.map(task => (
            <div className="col-md-4 mb-3" key={task.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{task.title}</h5>

                  <select
                    className="form-select mb-2"
                    value={task.status}
                    onChange={(e) =>
                      api.put(`/tasks/${task.id}`, {
                        ...task,
                        status: e.target.value,
                      }).then(fetchTasks)
                    }
                  >
                    <option>PENDING</option>
                    <option>IN_PROGRESS</option>
                    <option>DONE</option>
                  </select>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      api.delete(`/tasks/${task.id}`).then(fetchTasks)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-muted text-center">
              No tasks yet. Start by adding one 🚀
            </p>
          )}
        </div>

      </div>
    </>
  );
}

export default Dashboard;
