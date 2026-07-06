import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container hero">
      <div className="row align-items-center">

        <div className="col-md-6">

          <h1 className="display-2 fw-bold">
            Never Lose
          </h1>

          <h1 className="display-2 fw-bold text-success">
            What Matters
          </h1>

          <p className="lead mt-4">
            Helping people reconnect with their lost belongings through smart matching technology.
          </p>

          <Link to="/lost-item">
            <button className="btn btn-success btn-lg me-3">
              Report Lost Item
            </button>
          </Link>

          <Link to="/found-item">
            <button className="btn btn-outline-success btn-lg">
              Report Found Item
            </button>
          </Link>

        </div>

        <div className="col-md-6 text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
            alt="Lost and Found"
            className="hero-image"
          />

        </div>

      </div>
    </div>
  );
}

export default Hero;