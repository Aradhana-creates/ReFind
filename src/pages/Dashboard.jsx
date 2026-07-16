import { useEffect, useState } from "react";

function Dashboard() {
  const [lostCount, setLostCount] = useState(0);
  const [foundCount, setFoundCount] = useState(0);
  const [claimCount, setClaimCount] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);

  // Fetch Lost Items
  useEffect(() => {
    fetch("http://localhost:5001/api/lost")
      .then((res) => res.json())
      .then((data) => {
        setLostCount(data.data.length);
      })
      .catch((err) => console.log(err));
  }, []);

  // Fetch Found Items
  useEffect(() => {
    fetch("http://localhost:5001/api/found")
      .then((res) => res.json())
      .then((data) => {
        setFoundCount(data.data.length);
      })
      .catch((err) => console.log(err));
  }, []);

  // Fetch Claims
  useEffect(() => {
    fetch("http://localhost:5001/api/claims")
      .then((res) => res.json())
      .then((data) => {
        setClaimCount(data.data.length);
      })
      .catch((err) => console.log(err));
  }, []);

  // Fetch Notifications
  useEffect(() => {
    fetch("http://localhost:5001/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        setNotificationCount(data.data.length);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-5">
        📊 ReFind Dashboard
      </h1>

      <div className="row">

        {/* Lost Items */}
        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h1>📦</h1>
            <h4>Lost Items</h4>
            <h2>{lostCount}</h2>
          </div>
        </div>

        {/* Found Items */}
        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h1>📍</h1>
            <h4>Found Items</h4>
            <h2>{foundCount}</h2>
          </div>
        </div>

        {/* Claims */}
        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h1>🎁</h1>
            <h4>Claims</h4>
            <h2>{claimCount}</h2>
          </div>
        </div>

        {/* Notifications */}
        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h1>🔔</h1>
            <h4>Notifications</h4>
            <h2>{notificationCount}</h2>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;