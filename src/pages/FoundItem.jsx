import { useState } from "react";

function FoundItem() {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    location: "",
    foundDate: "",
    finderName: "",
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
      const response = await fetch("http://localhost:5001/api/found", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Found Item Submitted Successfully!");

        console.log(data);

        setFormData({
          itemName: "",
          category: "",
          description: "",
          location: "",
          foundDate: "",
          finderName: "",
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
      <h2 className="mb-4">📍 Report Found Item</h2>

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
          placeholder="Location Found"
          className="form-control mb-3"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="foundDate"
          className="form-control mb-3"
          value={formData.foundDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="finderName"
          placeholder="Finder Name"
          className="form-control mb-3"
          value={formData.finderName}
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

        <button type="submit" className="btn btn-primary w-100">
          Submit Found Item
        </button>

      </form>
    </div>
  );
}

export default FoundItem;