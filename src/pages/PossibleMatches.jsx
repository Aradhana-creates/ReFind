import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function PossibleMatches() {
  const navigate = useNavigate();

  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [matches, setMatches] = useState([]);

  // Fetch Lost Items
  useEffect(() => {
    fetch("http://localhost:5001/api/lost")
      .then((res) => res.json())
      .then((data) => setLostItems(data.data || []))
      .catch((err) => console.log(err));
  }, []);

  // Fetch Found Items
  useEffect(() => {
    fetch("http://localhost:5001/api/found")
      .then((res) => res.json())
      .then((data) => setFoundItems(data.data || []))
      .catch((err) => console.log(err));
  }, []);

  // Matching Logic
  useEffect(() => {
    const matchedItems = [];

    lostItems.forEach((lost) => {
      foundItems.forEach((found) => {
        const lostName = (lost.itemName || "").toLowerCase().trim();
        const foundName = (found.itemName || "").toLowerCase().trim();

        const lostCategory = (lost.category || "").toLowerCase().trim();
        const foundCategory = (found.category || "").toLowerCase().trim();

        const lostLocation = (lost.location || "").toLowerCase().trim();
        const foundLocation = (found.location || "").toLowerCase().trim();

        let score = 0;

        // Name Match
        if (
          lostName.includes(foundName) ||
          foundName.includes(lostName)
        ) {
          score += 40;
        }

        // Category Match
        if (lostCategory === foundCategory) {
          score += 30;
        }

        // Location Match
        if (lostLocation === foundLocation) {
          score += 30;
        }

        // Accept Match if score >= 60%
        if (score >= 60) {

  matchedItems.push({
    lostItem: lost,
    foundItem: found,
    score,
  });

  // Create Notification
  fetch("http://localhost:5001/api/notifications", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ownerName: lost.ownerName,
      itemName: lost.itemName,
      foundLocation: found.location,
      message: `${lost.itemName} may have been found at ${found.location}`,
    }),
  })
    .then((res) => res.json())
    .then((data) => console.log("Notification:", data))
    .catch((err) => console.log(err));

}
      });
    });

    setMatches(matchedItems);
  }, [lostItems, foundItems]);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🤝 Possible Matches</h2>

      <p className="text-center">
        <strong>Lost Items:</strong> {lostItems.length}
      </p>

      <p className="text-center">
        <strong>Found Items:</strong> {foundItems.length}
      </p>

      <hr />

      {matches.length === 0 ? (
        <h4 className="text-center text-danger">
          😔 No Matches Found
        </h4>
      ) : (
        <div className="row">
          {matches.map((match, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="card shadow-lg h-100">
                <div className="card-body">

                  <h3 className="text-success text-center">
                    🎉 Match Found
                  </h3>

                  <h5 className="text-center text-primary">
                    Match Score: {match.score}%
                  </h5>

                  <div className="progress my-3">
                    <div
                      className="progress-bar bg-success"
                      role="progressbar"
                      style={{ width: `${match.score}%` }}
                    >
                      {match.score}%
                    </div>
                  </div>

                  <hr />

                  <h5 className="text-primary">📦 Lost Item</h5>

                  <p><strong>Name:</strong> {match.lostItem.itemName}</p>
                  <p><strong>Category:</strong> {match.lostItem.category}</p>
                  <p><strong>Location:</strong> {match.lostItem.location}</p>
                  <p><strong>Owner:</strong> {match.lostItem.ownerName}</p>

                  <hr />

                  <h5 className="text-success">📍 Found Item</h5>

                  <p><strong>Name:</strong> {match.foundItem.itemName}</p>
                  <p><strong>Category:</strong> {match.foundItem.category}</p>
                  <p><strong>Location:</strong> {match.foundItem.location}</p>
                  <p><strong>Finder:</strong> {match.foundItem.finderName}</p>
                  <p><strong>Contact:</strong> {match.foundItem.contactNumber}</p>

                  <div className="d-grid gap-2 mt-4">
  <button className="btn btn-success">
    📞 Contact Finder
  </button>

  <button
    className="btn btn-warning"
    onClick={() =>
      navigate("/claim", {
        state: { match },
      })
    }
  >
    🎁 Claim Item
  </button>
</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PossibleMatches;