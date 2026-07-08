import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}
    >
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/user/1">User</Link>
    </nav>
  );
}

export default Navbar;
