import { useEffect, useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/api/notifications")
      .then((res) => res.json())
      .then((data) => setNotifications(data.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">
        🔔 Notifications
      </h2>

      {notifications.length === 0 ? (
        <h4 className="text-center text-danger">
          No Notifications
        </h4>
      ) : (
        notifications.map((note) => (
          <div className="card shadow p-3 mb-3" key={note._id}>
            <h5>{note.itemName}</h5>

            <p>
              <strong>Owner:</strong> {note.ownerName}
            </p>

            <p>
              <strong>Location:</strong> {note.foundLocation}
            </p>

            <p>{note.message}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;