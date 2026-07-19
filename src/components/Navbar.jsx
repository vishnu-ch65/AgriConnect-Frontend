import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "green",
        padding: "15px",
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link to="/products" style={{ color: "white", textDecoration: "none" }}>
        Products
      </Link>

      <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
        Login
      </Link>

      <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
        Register
      </Link>

      <Link
        to="/farmer-dashboard"
        style={{ color: "white", textDecoration: "none" }}
      >
        Farmer
      </Link>

      <Link
        to="/user-dashboard"
        style={{ color: "white", textDecoration: "none" }}
      >
        User
      </Link>

      <Link to="/orders" style={{ color: "white", textDecoration: "none" }}>
        Orders
      </Link>
    </nav>
  );
}

export default Navbar;