import { useEffect, useState } from "react";

function PossibleMatches() {
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [matches, setMatches] = useState([]);

  // Fetch Lost Items
  useEffect(() => {
    fetch("http://localhost:5000/api/lost")
      .then((res) => res.json())
      .then((data) => setLostItems(data.data || []))
      .catch((err) => console.log(err));
  }, []);

  // Fetch Found Items
  useEffect(() => {
    fetch("http://localhost:5000/api/found")
      .then((res) => res.json())
      .then((data) => setFoundItems(data.data || []))
      .catch((err) => console.log(err));
  }, []);

  // Smart Matching Logic
  useEffect(() => {
    const matchedItems = [];

    lostItems.forEach((lost) => {
      foundItems.forEach((found) => {
        const lostName = (lost.itemName || "").toLowerCase();
        const foundName = (found.itemName || "").toLowerCase();

        const lostCategory = (lost.category || "").toLowerCase();
        const foundCategory = (found.category || "").toLowerCase();

        const lostLocation = (lost.location || "").toLowerCase();
        const foundLocation = (found.location || "").toLowerCase();

        const nameMatch =
          lostName.includes(foundName) ||
          foundName.includes(lostName);

        const categoryMatch = lostCategory === foundCategory;
        const locationMatch = lostLocation === foundLocation;

        if (nameMatch && categoryMatch && locationMatch) {
          const alreadyExists = matchedItems.some(
            (match) =>
              match.lostItem._id === lost._id &&
              match.foundItem._id === found._id
          );

          if (!alreadyExists) {

            let score = 0;

            if (nameMatch) score += 40;
            if (categoryMatch) score += 30;
            if (locationMatch) score += 30;

            matchedItems.push({
              lostItem: lost,
              foundItem: found,
              score,
            });
          }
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

                  <h5 className="text-center text-primary mb-3">
                    🎯 Match Score: {match.score}%
                  </h5>

                  <hr />

                  <h4 className="text-primary">📦 Lost Item</h4>

                  <p><strong>Name:</strong> {match.lostItem.itemName}</p>

                  <p><strong>Category:</strong> {match.lostItem.category}</p>

                  <p><strong>Location:</strong> {match.lostItem.location}</p>

                  <p><strong>Owner:</strong> {match.lostItem.ownerName}</p>

                  <hr />

                  <h4 className="text-success">📍 Found Item</h4>

                  <p><strong>Name:</strong> {match.foundItem.itemName}</p>

                  <p><strong>Category:</strong> {match.foundItem.category}</p>

                  <p><strong>Location:</strong> {match.foundItem.location}</p>

                  <p><strong>Finder:</strong> {match.foundItem.finderName}</p>

                  <p><strong>Contact:</strong> {match.foundItem.contactNumber}</p>

                  <button className="btn btn-success w-100 mt-3">
                    📞 Contact Finder
                  </button>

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