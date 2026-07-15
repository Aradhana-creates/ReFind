import { useEffect, useState } from "react";

function LostItems() {
 
  const [lostItems, setLostItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  

  useEffect(() => {
    fetch("http://localhost:5001/api/lost")
      .then((res) => res.json())
      .then((data) => {
        setLostItems(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Filter items based on search, category and location
const filteredItems = lostItems.filter((item) => {
  const matchesSearch = item.itemName
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    category === "" || item.category === category;

  const matchesLocation =
    location === "" || item.location === location;

  return (
    matchesSearch &&
    matchesCategory &&
    matchesLocation
  );
});

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        📦 Lost Items
      </h2>

      {/* Search Box */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search Lost Items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Bottle">Bottle</option>
          <option value="Bag">Bag</option>
          <option value="Electronics">Electronics</option>
          <option value="Keys">Keys</option>
          <option value="ID Card">ID Card</option>
          <option value="Laptop">Laptop</option>
        </select>
      </div>
      {/* Location Filter */}
<div className="mb-4">
  <select
    className="form-select"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
  >
    <option value="">All Locations</option>
    <option value="Library">Library</option>
    <option value="Cafeteria">Cafeteria</option>
    <option value="Hostel">Hostel</option>
    <option value="Parking">Parking</option>
    <option value="Lab">Lab</option>
    <option value="Classroom">Classroom</option>
  </select>
</div>

      <div className="row">

        {filteredItems.length === 0 ? (
          <h4 className="text-center text-danger">
            No Lost Items Found
          </h4>
        ) : (
          filteredItems.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>

              <div className="card shadow p-3 h-100">

                <h4>{item.itemName}</h4>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>

                <p>
                  <strong>Location:</strong> {item.location}
                </p>

                <p>
                  <strong>Owner:</strong> {item.ownerName}
                </p>

                <p>
                  <strong>Contact:</strong> {item.contactNumber}
                </p>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default LostItems;