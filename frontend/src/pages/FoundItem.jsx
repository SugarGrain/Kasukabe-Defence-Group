
import "./FoundItem.css";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api/found-items";

const initialFormData = {
  itemName: "",
  category: "",
  color: "",
  location: "",
  dateFound: "",
  description: "",
};

function FoundItem() {
  const { user, isAdmin } = useAuth();

  const [formData, setFormData] = useState(initialFormData);
  const [foundItems, setFoundItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  // Get all found items
  const fetchFoundItems = async () => {
    try {
      setFetching(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch found items");
      }

      const data = await response.json();
      setFoundItems(data.items || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchFoundItems();
  }, []);

  // Handle form input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialFormData);
    setEditingId(null);
  };

  // Add or update found item
  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          foundDate: formData.dateFound,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Operation failed");
      }

      alert(
        editingId
          ? "Found item updated successfully!"
          : "Found item added successfully!"
      );

      resetForm();
      await fetchFoundItems();

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit found item
  const handleEdit = (item) => {
    setFormData({
      itemName: item.itemName || "",
      category: item.category || "",
      color: item.color || "",
      location: item.location || "",
      dateFound: item.dateFound
        ? String(item.dateFound).slice(0, 10)
        : "",
      description: item.description || "",
    });

    setEditingId(item._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete found item
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this found item?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete item");
      }

      alert("Found item deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchFoundItems();

    } catch (error) {
      alert(error.message);
    }
  };

  // Check ownership
  const canManageItem = (item) => {
    return Boolean(
      isAdmin ||
      (
        item.reportedBy &&
        String(item.reportedBy) ===
          String(user?._id || user?.id)
      )
    );
  };

  return (
    <div className="found-item-page">

      <h1>
        {editingId
          ? "Edit Found Item"
          : "Report a Found Item"}
      </h1>

      <p>
        Please provide information about the item you found.
      </p>

      {/* Found Item Form */}

      <form
        className="found-item-form"
        onSubmit={handleSubmit}
      >

        <div>
          <label htmlFor="itemName">Item Name</label>

          <input
            id="itemName"
            type="text"
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            placeholder="Enter item name"
            required
          />
        </div>

        <div>
          <label htmlFor="category">Category</label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Documents">Documents</option>
            <option value="Accessories">Accessories</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div>
          <label htmlFor="color">Item Color</label>

          <input
            id="color"
            type="text"
            name="color"
            value={formData.color}
            onChange={handleChange}
            placeholder="Enter item color"
          />
        </div>

        <div>
          <label htmlFor="location">Found Location</label>

          <input
            id="location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Where did you find the item?"
            required
          />
        </div>

        <div>
          <label htmlFor="dateFound">Found Date</label>

          <input
            id="dateFound"
            type="date"
            name="dateFound"
            max={new Date().toLocaleDateString("en-CA")}
            value={formData.dateFound}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the item"
            rows="4"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Processing..."
            : editingId
              ? "Update Found Item"
              : "Submit Found Item"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}

      </form>

      {/* Display all found items */}

      <section className="found-items-list">

        <h2>All Found Items</h2>

        <button
          type="button"
          onClick={fetchFoundItems}
          disabled={fetching}
        >
          Refresh Items
        </button>

        {fetching && <p>Loading found items...</p>}

        {error && <p>{error}</p>}

        {!fetching &&
          !error &&
          foundItems.length === 0 && (
            <p>No found items available.</p>
          )}

        {!fetching && foundItems.map((item) => (

          <div
            key={item._id}
            className="found-item-card"
          >

            <h3>{item.itemName}</h3>

            <p>
              <strong>Category:</strong> {item.category}
            </p>

            <p>
              <strong>Color:</strong>{" "}
              {item.color || "Not specified"}
            </p>

            <p>
              <strong>Location:</strong> {item.location}
            </p>

            <p>
              <strong>Found Date:</strong>{" "}
              {item.dateFound
                ? String(item.dateFound).slice(0, 10)
                : "Not specified"}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {item.description}
            </p>

            <p>
              <strong>Status:</strong> {item.status}
            </p>

            {/* Only owner or admin can manage item */}

            {canManageItem(item) && (
              <>
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>

                {item.status === "Available" && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                )}
              </>
            )}

          </div>

        ))}

      </section>

    </div>
  );
}

export default FoundItem;
