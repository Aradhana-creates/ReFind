function Stats() {
  return (
    <section className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        📊 ReFind Statistics
      </h2>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card border-0 shadow text-center p-4 h-100">
            <h1 className="display-4">📦</h1>
            <h2 className="text-success fw-bold mt-2">
              1200+
            </h2>
            <h5>Items Returned</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow text-center p-4 h-100">
            <h1 className="display-4">👥</h1>
            <h2 className="text-success fw-bold mt-2">
              450+
            </h2>
            <h5>Active Users</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow text-center p-4 h-100">
            <h1 className="display-4">🤝</h1>
            <h2 className="text-success fw-bold mt-2">
              98%
            </h2>
            <h5>Successful Matches</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow text-center p-4 h-100">
            <h1 className="display-4">⭐</h1>
            <h2 className="text-success fw-bold mt-2">
              24/7
            </h2>
            <h5>Support</h5>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Stats;