import { useState } from "react";
import { useLocation } from "react-router-dom";

function ClaimItem() {
  const location = useLocation();
  const match = location.state?.match;

  const [claim, setClaim] = useState({
    ownerName: "",
    contactNumber: "",
    description: "",
    uniqueIdentification: "",
  });

  const handleChange = (e) => {
    setClaim({
      ...claim,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const claimData = {
      ...claim,
      lostItemId: match?.lostItem?._id,
      foundItemId: match?.foundItem?._id,
      matchScore: match?.score,
    };

    try {
      const response = await fetch("http://localhost:5000/api/claims", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(claimData),
      });

      const data = await response.json();

      if (data.success) {
        alert("🎉 Claim Submitted Successfully!");

        setClaim({
          ownerName: "",
          contactNumber: "",
          description: "",
          uniqueIdentification: "",
        });
      } else {
        alert("❌ Failed to submit claim");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2 className="text-center text-success mb-4">
          🎁 Claim Your Item
        </h2>

        {match && (
          <div className="alert alert-info mb-4">
            <h4 className="text-center mb-3">📦 Matched Item Details</h4>

            <p><strong>Item Name:</strong> {match.foundItem.itemName}</p>
            <p><strong>Category:</strong> {match.foundItem.category}</p>
            <p><strong>Found Location:</strong> {match.foundItem.location}</p>
            <p><strong>Finder:</strong> {match.foundItem.finderName}</p>
            <p><strong>Contact:</strong> {match.foundItem.contactNumber}</p>
            <p><strong>Match Score:</strong> {match.score}%</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Owner Name</label>
            <input
              type="text"
              className="form-control"
              name="ownerName"
              value={claim.ownerName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contact Number</label>
            <input
              type="text"
              className="form-control"
              name="contactNumber"
              value={claim.contactNumber}
              onChange={handleChange}
              placeholder="Enter contact number"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Describe Your Item</label>
            <textarea
              className="form-control"
              rows="3"
              name="description"
              value={claim.description}
              onChange={handleChange}
              placeholder="Example: Black bottle with SSN sticker"
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Any Unique Identification?</label>
            <textarea
              className="form-control"
              rows="2"
              name="uniqueIdentification"
              value={claim.uniqueIdentification}
              onChange={handleChange}
              placeholder="Example: Name written on the bottle"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Submit Claim
          </button>

        </form>

      </div>
    </div>
  );
}

export default ClaimItem;