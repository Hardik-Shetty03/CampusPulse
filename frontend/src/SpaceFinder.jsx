
import { useState } from "react";
import "./SpaceFinder.css";

const spaces = [
  { id: 1, name: "Central Library", type: "Library", building: "Main Block", capacity: 100, occupied: 65 },
  { id: 2, name: "Digital Library", type: "Library", building: "Main Block", capacity: 60, occupied: 38 },
  { id: 3, name: "Computer Lab 1", type: "Lab", building: "Block A", capacity: 40, occupied: 40 },
  { id: 4, name: "Computer Lab 2", type: "Lab", building: "Block A", capacity: 40, occupied: 22 },
  { id: 5, name: "Classroom 201", type: "Classroom", building: "Block B", capacity: 60, occupied: 0 },
  { id: 6, name: "Classroom 305", type: "Classroom", building: "Block B", capacity: 50, occupied: 35 },
  { id: 7, name: "Innovation Study Room", type: "Study Room", building: "Innovation Block", capacity: 20, occupied: 8 },
  { id: 8, name: "Seminar Hall", type: "Classroom", building: "Main Block", capacity: 80, occupied: 12 },
];

function SpaceFinder() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [building, setBuilding] = useState("All");
  const [availability, setAvailability] = useState("All");

  const filteredSpaces = spaces.filter((space) => {
    const available = space.capacity - space.occupied;

    const matchesSearch =
      space.name.toLowerCase().includes(search.toLowerCase()) ||
      space.building.toLowerCase().includes(search.toLowerCase());

    const matchesType = type === "All" || space.type === type;
    const matchesBuilding = building === "All" || space.building === building;

    const matchesAvailability =
      availability === "All" ||
      (availability === "Available" && available > 0) ||
      (availability === "Full" && available === 0);

    return matchesSearch && matchesType && matchesBuilding && matchesAvailability;
  });

  const totalSeats = spaces.reduce((sum, space) => sum + space.capacity, 0);
  const availableSeats = spaces.reduce(
    (sum, space) => sum + space.capacity - space.occupied,
    0
  );

  return (
    <div className="space-page">
      <div className="space-header">
        <div>
          <span className="space-eyebrow">CAMPUS FACILITIES</span>
          <h1>Smart Space Finder</h1>
          <p>Discover available classrooms, labs and study spaces.</p>
        </div>
        <span className="demo-label">DEMO DATA</span>
      </div>

      <div className="space-stats">
        <div className="space-stat">
          <span>Total Spaces</span>
          <strong>{spaces.length}</strong>
        </div>
        <div className="space-stat">
          <span>Total Seats</span>
          <strong>{totalSeats}</strong>
        </div>
        <div className="space-stat">
          <span>Available Seats</span>
          <strong>{availableSeats}</strong>
        </div>
      </div>

      <div className="space-filters">
        <input
          type="text"
          placeholder="Search space or building..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="All">All Types</option>
          <option value="Classroom">Classrooms</option>
          <option value="Library">Libraries</option>
          <option value="Lab">Labs</option>
          <option value="Study Room">Study Rooms</option>
        </select>

        <select
          value={building}
          onChange={(event) => setBuilding(event.target.value)}
        >
          <option value="All">All Buildings</option>
          <option value="Main Block">Main Block</option>
          <option value="Block A">Block A</option>
          <option value="Block B">Block B</option>
          <option value="Innovation Block">Innovation Block</option>
        </select>

        <select
          value={availability}
          onChange={(event) => setAvailability(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Full">Full</option>
        </select>
      </div>

      <div className="space-results-heading">
        <h2>Campus Spaces</h2>
        <span>{filteredSpaces.length} results found</span>
      </div>

      <div className="space-grid">
        {filteredSpaces.map((space) => {
          const available = space.capacity - space.occupied;
          const isAvailable = available > 0;

          return (
            <article className="space-card" key={space.id}>
              <div className="space-card-top">
                <div className="space-card-icon">
                  {space.type === "Library" ? "📚" :
                   space.type === "Lab" ? "💻" :
                   space.type === "Study Room" ? "🪑" : "🏫"}
                </div>
                <span className={isAvailable ? "status available" : "status full"}>
                  {isAvailable ? "Available" : "Full"}
                </span>
              </div>

              <span className="space-type">{space.type}</span>
              <h3>{space.name}</h3>
              <p className="space-building">📍 {space.building}</p>

              <div className="seat-info">
                <div>
                  <span>Available seats</span>
                  <strong>{available} / {space.capacity}</strong>
                </div>
              </div>

              <div className="seat-bar">
                <div
                  className="seat-progress"
                  style={{ width: `${(available / space.capacity) * 100}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>

      {filteredSpaces.length === 0 && (
        <div className="no-spaces">
          <span>🔎</span>
          <h3>No spaces found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </div>
  );
}

export default SpaceFinder;
