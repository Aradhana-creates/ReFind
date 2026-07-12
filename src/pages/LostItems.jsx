import { useEffect, useState } from "react";

function LostItems() {
  const [lostItems, setLostItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/lost")
      .then((res) => res.json())
      .then((data) => {
        setLostItems(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📦 Lost Items</h2>

      <div className="row">
        {lostItems.map((item) => (
          <div className="col-md-4 mb-4" key={item._id}>
            <div className="card shadow p-3">
              <h4>{item.itemName}</h4>

              <p><strong>Category:</strong> {item.category}</p>

              <p><strong>Location:</strong> {item.location}</p>

              <p><strong>Owner:</strong> {item.ownerName}</p>

              <p><strong>Contact:</strong> {item.contactNumber}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LostItems;