function HowItWorks() {
  return (
    <section className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        🚀 How ReFind Works
      </h2>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card border-0 shadow h-100 text-center p-4">
            <h1 className="display-4">📱</h1>
            <h4 className="fw-bold mt-3">Report Item</h4>
            <p className="text-muted">
              Report your lost or found item with complete details in just a few clicks.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow h-100 text-center p-4">
            <h1 className="display-4">🔍</h1>
            <h4 className="fw-bold mt-3">Smart Matching</h4>
            <p className="text-muted">
              ReFind intelligently compares lost and found reports to identify possible matches.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow h-100 text-center p-4">
            <h1 className="display-4">🔔</h1>
            <h4 className="fw-bold mt-3">Instant Alerts</h4>
            <p className="text-muted">
              Owners receive notifications immediately when a potential match is detected.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow h-100 text-center p-4">
            <h1 className="display-4">🤝</h1>
            <h4 className="fw-bold mt-3">Claim & Collect</h4>
            <p className="text-muted">
              Verify ownership securely and collect your item from the finder.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;