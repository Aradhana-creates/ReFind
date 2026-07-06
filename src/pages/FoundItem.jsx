import { useState } from "react";

function FoundItem() {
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

    alert("Found Item Submitted Successfully!");
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg p-4 rounded-4">

            <h2 className="text-primary text-center mb-4">
              Report Found Item
            </h2>

            <form onSubmit={handleSubmit}>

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

              <div className="mb-3">
                <label className="form-label">Found Location</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  placeholder="Where did you find it?"
                  onChange={handleChange}
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Date Found</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Time Found</label>
                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  name="description"
                  placeholder="Describe the found item..."
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">Your Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Your Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Submit Found Item
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
}

export default FoundItem;