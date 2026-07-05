function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4">
      <div className="container-fluid">

        <a className="navbar-brand fw-bold fs-2 text-success" href="#">
          📍 ReFind
        </a>

        <div className="ms-auto">

          <button className="btn btn-outline-success me-2">
            Login
          </button>

          <button className="btn btn-success">
            Sign Up
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;