import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function Home() {
  const { state } = useTasks();
  const navigate = useNavigate();

  const total = state.tasks.length;
  const done = state.tasks.filter((t) => t.done).length;
  const active = total - done;
  const high = state.tasks.filter((t) => t.priority === "high" && !t.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const recentTasks = [...state.tasks].reverse().slice(0, 3);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px",
      }}
    >
      <h2 style={{ fontSize: "22px", marginBottom: "4px" }}>Dashboard</h2>
      <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "24px" }}>
        Here's what's going on with your tasks
      </p>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "10px",
            padding: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "28px", fontWeight: 700, color: "#6366f1" }}>{total}</p>
          <p style={{ fontSize: "13px", color: "#6b7280" }}>Total</p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "10px",
            padding: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "28px", fontWeight: 700, color: "#f59e0b" }}>{active}</p>
          <p style={{ fontSize: "13px", color: "#6b7280" }}>Active</p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "10px",
            padding: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "28px", fontWeight: 700, color: "#22c55e" }}>{done}</p>
          <p style={{ fontSize: "13px", color: "#6b7280" }}>Done</p>
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          background: "white",
          borderRadius: "10px",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <p style={{ fontSize: "14px", fontWeight: 500 }}>Overall Progress</p>
          <p style={{ fontSize: "14px", fontWeight: 600, color: "#6366f1" }}>{percent}%</p>
        </div>
        <div
          style={{
            background: "#e5e7eb",
            borderRadius: "999px",
            height: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "#6366f1",
              height: "100%",
              width: `${percent}%`,
              borderRadius: "999px",
              transition: "width 0.4s ease",
            }}
          />
        </div>
        {high > 0 && (
          <p
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: "#991b1b",
              background: "#fee2e2",
              padding: "6px 12px",
              borderRadius: "6px",
            }}
          >
            ⚠ {high} high priority task{high > 1 ? "s" : ""} still pending
          </p>
        )}
      </div>

      {/* Recent tasks */}
      <div
        style={{
          background: "white",
          borderRadius: "10px",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <p style={{ fontSize: "14px", fontWeight: 500 }}>Recent Tasks</p>
          <button
            onClick={() => navigate("/tasks")}
            style={{ background: "transparent", color: "#6366f1", fontSize: "13px", padding: "0" }}
          >
            View all →
          </button>
        </div>

        {recentTasks.length === 0 ? (
          <p style={{ color: "#9ca3af", fontSize: "14px" }}>No tasks yet</p>
        ) : (
          recentTasks.map((task) => (
            <div
              key={task.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 0",
                borderBottom: "1px solid #f3f4f6",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: task.done ? "#22c55e" : "#6366f1",
                }}
              />
              <p
                style={{
                  flex: 1,
                  fontSize: "14px",
                  textDecoration: task.done ? "line-through" : "none",
                  color: task.done ? "#9ca3af" : "#1a1a1a",
                }}
              >
                {task.title}
              </p>
              <span style={{ fontSize: "12px", color: "#9ca3af" }}>{task.priority}</span>
            </div>
          ))
        )}
      </div>

      {/* Action button */}
      <button
        onClick={() => navigate("/add")}
        style={{
          width: "100%",
          background: "#6366f1",
          color: "white",
          padding: "12px",
          fontSize: "15px",
          fontWeight: 500,
          borderRadius: "10px",
        }}
      >
        + Add New Task
      </button>
    </div>
  );
}

export default Home;
