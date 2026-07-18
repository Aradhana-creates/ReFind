import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="container py-5"
      style={{ minHeight: "85vh", display: "flex", alignItems: "center" }}
    >
      <div className="row align-items-center">

        <div className="col-lg-6">

          <span className="badge bg-success fs-6 mb-3">
            Smart Lost & Found Platform
          </span>

          <h1 className="display-2 fw-bold">
            Never Lose
          </h1>

          <h1
            className="display-2 fw-bold"
            style={{
              color: "#198754",
            }}
          >
            What Matters
          </h1>

          <p className="lead text-secondary mt-4 mb-4">
            ReFind helps students and communities reconnect with lost
            belongings using smart matching technology. Report lost items,
            report found items, and discover possible matches instantly.
          </p>

          <div className="d-flex flex-wrap gap-3">

            <Link to="/lost-item">
              <button className="btn btn-success btn-lg px-4 shadow">
                📦 Report Lost
              </button>
            </Link>

            <Link to="/found-item">
              <button className="btn btn-outline-success btn-lg px-4">
                📍 Report Found
              </button>
            </Link>

          </div>

        </div>

        <div className="col-lg-6 text-center mt-5 mt-lg-0">

          <div
            className="shadow-lg rounded-4 p-4 bg-light"
            style={{
              display: "inline-block",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
              alt="Lost and Found"
              className="img-fluid"
              style={{
                maxWidth: "350px",
              }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;