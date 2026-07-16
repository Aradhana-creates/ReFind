import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5001/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        setNotificationCount(data.count || 0);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          📍 ReFind
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/lost-item">
                Report Lost
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/found-item">
                Report Found
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/lost-items">
                Lost Items
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/found-items">
                Found Items
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/matches">
                Matches
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/dashboard">
                Dashboard
              </Link>
            </li>

            {/* Notification Bell */}
            <li className="nav-item mx-2">
              <Link to="/notifications">
                <button className="btn btn-warning position-relative">
                  🔔
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {notificationCount}
                  </span>
                </button>
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/login">
                <button className="btn btn-light me-2">
                  Login
                </button>
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/register">
                <button className="btn btn-dark">
                  Sign Up
                </button>
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;