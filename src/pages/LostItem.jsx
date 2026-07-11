import { useState } from "react";

function LostItem() {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    location: "",
    lostDate: "",
    ownerName: "",
    contactNumber: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/lost", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Lost Item Submitted Successfully!");

        console.log(data);

        setFormData({
          itemName: "",
          category: "",
          description: "",
          location: "",
          lostDate: "",
          ownerName: "",
          contactNumber: "",
        });
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📦 Report Lost Item</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          className="form-control mb-3"
          value={formData.itemName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          className="form-control mb-3"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="form-control mb-3"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          className="form-control mb-3"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="lostDate"
          className="form-control mb-3"
          value={formData.lostDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="ownerName"
          placeholder="Owner Name"
          className="form-control mb-3"
          value={formData.ownerName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          className="form-control mb-3"
          value={formData.contactNumber}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn btn-success w-100">
          Submit Lost Item
        </button>

      </form>
    </div>
  );
}

export default LostItem;