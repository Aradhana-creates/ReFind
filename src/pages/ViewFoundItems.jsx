import { useEffect, useState } from "react";

function ViewFoundItems() {
  const [foundItems, setFoundItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/found")
      .then((res) => res.json())
      .then((data) => {
        setFoundItems(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📍 Found Items</h2>

      <div className="row">
        {foundItems.map((item) => (
          <div className="col-md-4 mb-4" key={item._id}>
            <div className="card shadow p-3">
              <h4>{item.itemName}</h4>

              <p><strong>Category:</strong> {item.category}</p>

              <p><strong>Location:</strong> {item.location}</p>

              <p><strong>Finder:</strong> {item.finderName}</p>

              <p><strong>Contact:</strong> {item.contactNumber}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewFoundItems;