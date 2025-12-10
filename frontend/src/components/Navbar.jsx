import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { token, logout } = useAuth();   // <-- works correctly

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",   // ✅ added for vertical alignment
        padding: "15px",
        background: "#222",
        color: "white",
      }}
    >
      {/* ✅ Added Logo + Brand */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src="https://th.bing.com/th/id/OIP.vBmeNfhXI1Sue8fAfAmKWAHaEK?w=307&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"   // place logo in /public folder
          alt="ClickKart Logo"
          style={{ height: "40px", marginRight: "10px" }}
        />
        <span style={{ fontSize: "22px", fontWeight: "bold", color: "#FFD700" }}>
          ClickKart
        </span>
      </div>

      <div>
        <Link to="/" style={{ color: "white", textDecoration: "none", marginRight: 20 }}>
          HOME
        </Link>

        {token && (
          <>
            <Link
              to="/todos"
              style={{ color: "white", textDecoration: "none", marginRight: 20 }}
            >
              TODOS
            </Link>

            <Link
              to="/products"
              style={{ color: "white", textDecoration: "none", marginRight: 20 }}
            >
              PRODUCTS
            </Link>
          </>
        )}
      </div>

      <div>
        {!token ? (
          <>
            <Link
              to="/login"
              style={{ color: "white", textDecoration: "none", marginRight: 20 }}
            >
              LOGIN
            </Link>

            <Link
              to="/register"
              style={{ color: "white", textDecoration: "none" }}
            >
              REGISTER
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "8px 15px",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            LOGOUT
          </button>
        )}
      </div>
    </nav>
  );
}