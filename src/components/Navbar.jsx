import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <nav
      style={{
        background: "#6366f1",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "60px",
      }}
    >
      <h1 style={{ color: "white", fontSize: "18px", fontWeight: 600 }}>Task Manager</h1>

      <div style={{ display: "flex", gap: "8px" }}>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            fontSize: "14px",
            background: isActive("/") ? "rgba(255,255,255,0.25)" : "transparent",
          }}
        >
          Home
        </Link>

        <Link
          to="/tasks"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "6px 14px",
            borderRadius: "14px",
            fontSize: "14px",
            background: isActive("/tasks") ? "rgba(255,255,255,0.25)" : "transparent",
          }}
        >
          Tasks
        </Link>

        <Link
          to="/add"
          style={{
            color: "#6366f1",
            textDecoration: "none",
            padding: "6px 14px",
            fontSize: "14px",
            background: "white",
            fontWeight: 500,
          }}
        >
          + Add Task
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
