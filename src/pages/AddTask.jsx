import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); //stops the browser from reloading the page on from submit

    if (!title.trim()) {
      setError("Please enter a task title");
      return;
    }

    addTask({ title, priority });
    navigate("/tasks");
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "0 16px",
      }}
    >
      <h2 style={{ marginBottom: "24px", fontSize: "22px" }}>Add New Task</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", fontWeight: 500 }}>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Buy groceries"
          />
          {error && <p style={{ color: "#ef4444", fontSize: "13px" }}>{error}</p>}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", fontWeight: 500 }}>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
          <button
            type="submit"
            style={{
              flex: 1,
              background: "#6366f1",
              color: "white",
              padding: "10px",
              fontWeight: 500,
            }}
          >
            Add Task
          </button>

          <button
            type="button"
            onClick={() => navigate("/tasks")}
            style={{
              flex: 1,
              background: "#f3f4f6",
              color: "#374151",
              padding: "10px",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTask;
