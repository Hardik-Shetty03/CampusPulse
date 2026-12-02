
import { useState } from "react";
import "./LostFound.css";

const initialItems = [
  {
    id: 1,
    name: "Black Wallet",
    category: "Accessories",
    type: "Lost",
    location: "Library - First Floor",
    date: "29 Nov 2026",
    description: "A black leather wallet with a student ID inside.",
    image: "",
  },
  {
    id: 2,
    name: "Blue Water Bottle",
    category: "Personal Items",
    type: "Found",
    location: "Block A - Classroom 204",
    date: "28 Nov 2026",
    description: "Blue insulated water bottle found after class.",
    image: "",
  },
  {
    id: 3,
    name: "Scientific Calculator",
    category: "Electronics",
    type: "Lost",
    location: "Examination Hall",
    date: "27 Nov 2026",
    description: "Casio scientific calculator, black in colour.",
    image: "",
  },
];

function LostFound() {
  const [items, setItems] = useState(initialItems);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [itemType, setItemType] = useState("Lost");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Accessories");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !location.trim() || !date || !description.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      category,
      type: itemType,
      location,
      date,
      description,
      image,
    };

    setItems((previous) => [newItem, ...previous]);

    setName("");
    setCategory("Accessories");
    setLocation("");
    setDate("");
    setDescription("");
    setImage("");

    alert(`${itemType} item posted successfully!`);
  };

  const filteredItems = items.filter((item) => {
    const matchesFilter = filter === "All" || item.type === filter;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const lostCount = items.filter((item) => item.type === "Lost").length;
  const foundCount = items.filter((item) => item.type === "Found").length;

  const possibleMatches = items.filter(
    (item) => item.type === "Found"
  );

  return (
    <div className="lost-page">
      <div className="lost-header">
        <div>
          <span className="lost-eyebrow">CAMPUS COMMUNITY</span>
          <h1>AI Lost & Found</h1>
          <p>
            Lost something on campus? Help others return missing belongings
            to their owners.
          </p>
        </div>

        <div className="lost-header-icon">🔍</div>
      </div>

      <div className="lost-demo-note">
        ℹ️ Demo mode — item posts are stored temporarily in this browser session.
        Matching suggestions are sample results, not real AI predictions.
      </div>

      <div className="lost-stats">
        <div className="lost-stat-card">
          <span className="lost-stat-icon">📦</span>
          <div>
            <p>Total Posts</p>
            <h2>{items.length}</h2>
          </div>
        </div>

        <div className="lost-stat-card">
          <span className="lost-stat-icon">🔎</span>
          <div>
            <p>Lost Items</p>
            <h2>{lostCount}</h2>
          </div>
        </div>

        <div className="lost-stat-card">
          <span className="lost-stat-icon">🤝</span>
          <div>
            <p>Found Items</p>
            <h2>{foundCount}</h2>
          </div>
        </div>
      </div>

      <div className="lost-layout">
        <section className="lost-form-card">
          <div className="lost-section-heading">
            <div>
              <h2>Post an Item</h2>
              <p>Share details about a lost or found item.</p>
            </div>
            <span>✏️</span>
          </div>

          <form className="lost-form" onSubmit={handleSubmit}>
            <label>Post Type *</label>
            <div className="lost-type-selector">
              <button
                type="button"
                className={itemType === "Lost" ? "selected" : ""}
                onClick={() => setItemType("Lost")}
              >
                🔎 I Lost Something
              </button>

              <button
                type="button"
                className={itemType === "Found" ? "selected" : ""}
                onClick={() => setItemType("Found")}
              >
                🤝 I Found Something
              </button>
            </div>

            <label>Item Name *</label>
            <input
              type="text"
              placeholder="e.g. Black wallet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Accessories</option>
              <option>Electronics</option>
              <option>Books & Stationery</option>
              <option>Personal Items</option>
              <option>Clothing</option>
              <option>Documents</option>
              <option>Other</option>
            </select>

            <label>Location *</label>
            <input
              type="text"
              placeholder="Where was it lost or found?"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <label>Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <label>Description *</label>
            <textarea
              rows="4"
              placeholder="Describe the item and any identifying details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <label>Item Photo (Optional)</label>
            <div className="lost-upload">
              <input
                type="file"
                id="lost-image"
                accept="image/*"
                onChange={handleImage}
              />

              <label htmlFor="lost-image">
                📷 Choose Item Photo
              </label>

              {image && (
                <img
                  src={image}
                  alt="Item preview"
                  className="lost-image-preview"
                />
              )}
            </div>

            <button type="submit" className="lost-submit-btn">
              Post Item <span>→</span>
            </button>
          </form>
        </section>

        <div className="lost-right">
          <section className="lost-items-card">
            <div className="lost-section-heading">
              <div>
                <h2>Community Items</h2>
                <p>Browse items reported by students.</p>
              </div>
              <span>📋</span>
            </div>

            <input
              className="lost-search"
              type="text"
              placeholder="Search by item, category or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="lost-filters">
              {["All", "Lost", "Found"].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={filter === value ? "active" : ""}
                  onClick={() => setFilter(value)}
                >
                  {value}
                </button>
              ))}
            </div>

            <div className="lost-item-list">
              {filteredItems.length === 0 ? (
                <div className="lost-empty">
                  <span>📭</span>
                  <h3>No items found</h3>
                  <p>Try another search or category.</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <article className="lost-item" key={item.id}>
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="lost-item-image"
                      />
                    ) : (
                      <div className="lost-item-placeholder">
                        {item.type === "Lost" ? "🔎" : "📦"}
                      </div>
                    )}

                    <div className="lost-item-content">
                      <div className="lost-item-top">
                        <span
                          className={`lost-badge ${item.type.toLowerCase()}`}
                        >
                          {item.type}
                        </span>
                        <span className="lost-item-date">{item.date}</span>
                      </div>

                      <h3>{item.name}</h3>
                      <p>{item.description}</p>

                      <div className="lost-item-meta">
                        <span>📂 {item.category}</span>
                        <span>📍 {item.location}</span>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          <section className="lost-match-card">
            <div className="lost-match-icon">✨</div>
            <div>
              <h2>Possible Matches</h2>
              <p>
                {possibleMatches.length} found-item post(s) are available
                to review. These are demo suggestions, not confirmed matches.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default LostFound;
