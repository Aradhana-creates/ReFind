import { useState } from "react";

function LostItem() {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    color: "",
    brand: "",
    location: "",
    date: "",
    time: "",
    description: "",
    phone: "",
    email: "",
    reward: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);

    alert("Lost Item Submitted Successfully!");
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg p-4 rounded-4">

            <h2 className="text-success text-center mb-4">
              Report Lost Item
            </h2>

            <form onSubmit={handleSubmit}>

              {/* Item Name */}
              <div className="mb-3">
                <label className="form-label">Item Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="itemName"
                  placeholder="Enter item name"
                  onChange={handleChange}
                />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label className="form-label">Category</label>

                <select
                  className="form-select"
                  name="category"
                  onChange={handleChange}
                >
                  <option value="">Select Category</option>
                  <option>Electronics</option>
                  <option>Wallet</option>
                  <option>Bag</option>
                  <option>Keys</option>
                  <option>ID Card</option>
                  <option>Books</option>
                  <option>Water Bottle</option>
                  <option>Others</option>
                </select>

              </div>

              {/* Color */}
              <div className="mb-3">
                <label className="form-label">Color</label>
                <input
                  type="text"
                  className="form-control"
                  name="color"
                  placeholder="Enter item color"
                  onChange={handleChange}
                />
              </div>

              {/* Brand */}
              <div className="mb-3">
                <label className="form-label">Brand</label>
                <input
                  type="text"
                  className="form-control"
                  name="brand"
                  placeholder="Example: Samsung, Nike, HP"
                  onChange={handleChange}
                />
              </div>

              {/* Location */}
              <div className="mb-3">
                <label className="form-label">Last Seen Location</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  placeholder="Enter last seen location"
                  onChange={handleChange}
                />
              </div>

              {/* Date & Time */}
              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Date Lost</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Time Lost</label>
                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    onChange={handleChange}
                  />
                </div>

              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  name="description"
                  placeholder="Describe your item..."
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                />
              </div>

              {/* Reward */}
              <div className="mb-3">
                <label className="form-label">Reward (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  name="reward"
                  placeholder="Example: ₹500"
                  onChange={handleChange}
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-success w-100 py-2">
                Submit Report
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
}

export default LostItem;