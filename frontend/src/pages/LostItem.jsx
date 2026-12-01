import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { requestJson } from "../api/request.js";
import "./LostItem.css";

const API_URL = "/api/lost-items";
const initialFormData = {
  itemName: "",
  category: "",
  color: "",
  location: "",
  dateLost: "",
  description: "",
};

async function requestLostItems() {
  const result = await requestJson(
    API_URL,
    undefined,
    "Failed to fetch lost items.",
  );

  if (!Array.isArray(result.items)) {
    throw new Error("Invalid lost items response.");
  }

  return result.items;
}

function LostItem() {
  const [formData, setFormData] = useState(initialFormData);
  const [lostItems, setLostItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const today = new Date();
  const maxDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000,
  )
    .toISOString()
    .slice(0, 10);

  useEffect(() => {
    let active = true;

    requestLostItems()
      .then((items) => {
        if (active) {
          setLostItems(items);
        }
      })
      .catch((requestError) => {
        if (active) {
          setLoadError(requestError.message || "Failed to fetch lost items.");
        }
      })
      .finally(() => {
        if (active) {
          setFetching(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const fetchLostItems = async () => {
    setFetching(true);
    setLoadError("");

    try {
      setLostItems(await requestLostItems());
    } catch (requestError) {
      setLoadError(requestError.message || "Failed to fetch lost items.");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setSuccess("");
    setLoading(true);

    try {
      const result = await requestJson(
        API_URL,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
        "Failed to submit lost item report.",
      );

      setFormData(initialFormData);
      setSuccess(result.message || "Lost item report submitted.");
      await fetchLostItems();
    } catch (requestError) {
      setFormError(
        requestError.message || "Failed to submit lost item report.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="lost-item-page">
        <h1>Report a Lost Item</h1>
        <p>Share the details of the item you lost on campus.</p>

        <form className="lost-item-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="lost-item-name">Item name</label>
            <input
              id="lost-item-name"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="What did you lose?"
              required
            />
          </div>

          <div>
            <label htmlFor="lost-item-category">Category</label>
            <select
              id="lost-item-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Electronics">Electronics</option>
              <option value="Documents">Documents</option>
              <option value="Accessories">Accessories</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label htmlFor="lost-item-color">Color</label>
            <input
              id="lost-item-color"
              name="color"
              value={formData.color}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>

          <div>
            <label htmlFor="lost-item-location">Last seen location</label>
            <input
              id="lost-item-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Where did you last see it?"
              required
            />
          </div>

          <div>
            <label htmlFor="lost-item-date">Date lost</label>
            <input
              id="lost-item-date"
              type="date"
              name="dateLost"
              value={formData.dateLost}
              onChange={handleChange}
              max={maxDate}
              required
            />
          </div>

          <div>
            <label htmlFor="lost-item-description">Description</label>
            <textarea
              id="lost-item-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add identifying details (optional)"
              rows="4"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Lost Item"}
          </button>
        </form>

        {formError && (
          <p className="lost-item-message is-error" role="alert">
            {formError}
          </p>
        )}
        {success && (
          <p className="lost-item-message is-success" role="status">
            {success}
          </p>
        )}

        <section className="lost-items-list" aria-labelledby="lost-items-title">
          <div className="lost-items-heading">
            <h2 id="lost-items-title">Reported Lost Items</h2>
            <button
              type="button"
              onClick={fetchLostItems}
              disabled={fetching}
            >
              Refresh
            </button>
          </div>

          {fetching && <p>Loading lost item reports...</p>}
          {!fetching && loadError && (
            <p className="lost-item-message is-error" role="alert">
              {loadError}
            </p>
          )}
          {!fetching && !loadError && lostItems.length === 0 && (
            <p>No lost item reports yet.</p>
          )}

          {!fetching && !loadError &&
            lostItems.map((item) => (
              <article className="lost-item-card" key={item._id}>
                <h3>{item.itemName}</h3>
                <p>
                  <strong>Category:</strong> {item.category}
                </p>
                <p>
                  <strong>Color:</strong> {item.color || "Not specified"}
                </p>
                <p>
                  <strong>Last seen:</strong> {item.location}
                </p>
                <p>
                  <strong>Date lost:</strong>{" "}
                  {item.dateLost
                    ? String(item.dateLost).slice(0, 10)
                    : "Not specified"}
                </p>
                {item.description && (
                  <p>
                    <strong>Description:</strong> {item.description}
                  </p>
                )}
              </article>
            ))}
        </section>
      </main>
    </>
  );
}

export default LostItem;
