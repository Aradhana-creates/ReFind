import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4">
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold fs-2 text-success text-decoration-none" to="/">
          📍 ReFind
        </Link>

        <div className="ms-auto">

          <Link to="/login">
            <button className="btn btn-outline-success me-2">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="btn btn-success">
              Sign Up
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;