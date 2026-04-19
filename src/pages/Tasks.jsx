import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const priorityColors = {
  high: { background: "#fee2e2", color: "#991b1b" },
  medium: { background: "#fef3c7", color: "#92400e" },
  low: { background: "#dcfce7", color: "#166534" },
};

function Tasks() {
  const { state, deleteTask, toggleTask } = useTasks();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");

  const filtered = state.tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  const doneCount = state.tasks.filter((t) => t.done).length;
  const totalCount = state.tasks.length;

  if (totalCount === 0) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "40px auto",
          padding: "0 16px",
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: "48px", marginBottom: "12px" }}>📋</p>
        <h2 style={{ marginBottom: "8px" }}>No tasks yet</h2>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>Add your first task to get started</p>
        <button
          onClick={() => navigate("/add")}
          style={{ background: "#6366f1", color: "white", padding: "10px 24px" }}
        >
          + Add Task
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "22px", marginBottom: "4px" }}>My Tasks</h2>
          <p style={{ color: "#6b7280", fontSize: "14px" }}>
            {doneCount} of {totalCount} completed
          </p>
        </div>
        <button
          onClick={() => navigate("/add")}
          style={{ background: "#6366f1", color: "white", padding: "8px 16px" }}
        >
          + Add Task
        </button>
      </div>

      {/* Filter buttons */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "6px 16px",
              background: filter === f ? "#6366f1" : "#e5e7eb",
              color: filter === f ? "white" : "#374151",
              fontWeight: filter === f ? 500 : 400,
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task list */}
      {filtered.length === 0 ? (
        <p style={{ color: "#6b7280", textAlign: "center", padding: "2rem 0" }}>
          No {filter} tasks
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {filtered.map((task) => (
            <div
              key={task.id}
              style={{
                background: "white",
                borderRadius: "10px",
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
                opacity: task.done ? 0.6 : 1,
              }}
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                style={{ width: "18px", height: "18px", cursor: "pointer", accentColor: "#6366f1" }}
              />

              {/* Task info */}
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    textDecoration: task.done ? "line-through" : "none",
                    color: task.done ? "#9ca3af" : "#1a1a1a",
                    marginBottom: "4px",
                  }}
                >
                  {task.title}
                </p>
                <p style={{ fontSize: "12px", color: "#9ca3af" }}>Added {task.createdAt}</p>
              </div>

              {/* Priority badge */}
              <span
                style={{
                  fontSize: "12px",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  fontWeight: 500,
                  ...priorityColors[task.priority],
                }}
              >
                {task.priority}
              </span>

              {/* Delete button */}
              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "#fee2e2",
                  color: "#991b1b",
                  padding: "6px 12px",
                  fontSize: "13px",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;
