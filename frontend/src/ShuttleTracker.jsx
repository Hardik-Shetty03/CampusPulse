
import { useState } from "react";
import "./ShuttleTracker.css";

const buses = [
  {
    id: "BUS 01",
    route: "North Campus Route",
    driver: "Arun Kumar",
    registration: "KA 20 AB 1234",
    departure: "08:15 AM",
    arrival: "08:45 AM",
    capacity: 40,
    occupied: 25,
    status: "On Route",
    stops: ["Main Gate", "Hostel", "Library", "Engineering Block", "Canteen"],
  },
  {
    id: "BUS 02",
    route: "City Centre Route",
    driver: "Rahul Shetty",
    registration: "KA 20 CD 5678",
    departure: "08:30 AM",
    arrival: "09:00 AM",
    capacity: 35,
    occupied: 35,
    status: "Full",
    stops: ["City Centre", "Central Bus Stand", "Main Gate", "Academic Block"],
  },
  {
    id: "BUS 03",
    route: "South Campus Route",
    driver: "Vikram Rao",
    registration: "KA 20 EF 9012",
    departure: "09:00 AM",
    arrival: "09:30 AM",
    capacity: 40,
    occupied: 18,
    status: "On Route",
    stops: ["South Gate", "Sports Complex", "Hostel", "Library", "Main Gate"],
  },
  {
    id: "BUS 04",
    route: "Hostel Express",
    driver: "Kiran Shetty",
    registration: "KA 20 GH 3456",
    departure: "09:15 AM",
    arrival: "09:35 AM",
    capacity: 30,
    occupied: 10,
    status: "On Route",
    stops: ["Boys Hostel", "Girls Hostel", "Canteen", "Main Gate"],
  },
];

function ShuttleTracker() {
  const [selectedBus, setSelectedBus] = useState(buses[0]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredBuses = buses.filter((bus) => {
    const matchesSearch =
      bus.route.toLowerCase().includes(search.toLowerCase()) ||
      bus.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || bus.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const availableSeats = selectedBus.capacity - selectedBus.occupied;

  return (
    <div className="shuttle-page">
      <section className="shuttle-header">
        <div>
          <span className="shuttle-eyebrow">CAMPUS TRANSPORT</span>
          <h1>Campus Shuttle Tracker</h1>
          <p>Explore shuttle routes, stops and seat availability.</p>
        </div>
        <span className="shuttle-demo-label">DEMO DATA</span>
      </section>

      <section className="shuttle-stats">
        <div className="shuttle-stat">
          <span>Total Shuttles</span>
          <strong>{buses.length}</strong>
        </div>
        <div className="shuttle-stat">
          <span>Running Shuttles</span>
          <strong>{buses.filter((bus) => bus.status === "On Route").length}</strong>
        </div>
        <div className="shuttle-stat">
          <span>Available Seats</span>
          <strong>
            {buses.reduce((sum, bus) => sum + bus.capacity - bus.occupied, 0)}
          </strong>
        </div>
      </section>

      <section className="shuttle-layout">
        <div className="shuttle-list-panel">
          <div className="shuttle-section-title">
            <div>
              <h2>Available Routes</h2>
              <p>Select a shuttle to view its details.</p>
            </div>
          </div>

          <div className="shuttle-filters">
            <input
              type="text"
              placeholder="Search route or bus..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Shuttles</option>
              <option value="On Route">On Route</option>
              <option value="Full">Full</option>
            </select>
          </div>

          <div className="shuttle-bus-list">
            {filteredBuses.map((bus) => (
              <button
                key={bus.id}
                className={`shuttle-bus-card ${
                  selectedBus.id === bus.id ? "selected" : ""
                }`}
                onClick={() => setSelectedBus(bus)}
              >
                <div className="shuttle-bus-icon">🚌</div>

                <div className="shuttle-bus-info">
                  <strong>{bus.route}</strong>
                  <span>{bus.id} · {bus.departure}</span>
                  <span className="shuttle-bus-seats">
                    {bus.capacity - bus.occupied} seats available
                  </span>
                </div>

                <span
                  className={`shuttle-status ${
                    bus.status === "Full" ? "shuttle-full" : "shuttle-running"
                  }`}
                >
                  {bus.status}
                </span>
              </button>
            ))}

            {filteredBuses.length === 0 && (
              <div className="shuttle-empty">
                <span>🔎</span>
                <p>No shuttle routes found.</p>
              </div>
            )}
          </div>
        </div>

        <div className="shuttle-details-panel">
          <div className="shuttle-detail-heading">
            <div>
              <span className="shuttle-eyebrow">SELECTED SHUTTLE</span>
              <h2>{selectedBus.route}</h2>
              <p>{selectedBus.id} · {selectedBus.registration}</p>
            </div>
            <span className="shuttle-large-icon">🚌</span>
          </div>

          <div className="shuttle-trip-info">
            <div>
              <span>Departure</span>
              <strong>{selectedBus.departure}</strong>
            </div>
            <div>
              <span>Estimated Arrival</span>
              <strong>{selectedBus.arrival}</strong>
            </div>
          </div>

          <div className="shuttle-map">
            <div className="shuttle-map-top">
              <strong>Route Overview</strong>
              <span>Illustrative route</span>
            </div>

            <div className="shuttle-route-line">
              {selectedBus.stops.map((stop, index) => (
                <div className="shuttle-stop" key={`${stop}-${index}`}>
                  <div className={`shuttle-stop-dot ${index === 0 ? "start" : ""}`} />
                  <span>{stop}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shuttle-seat-section">
            <div className="shuttle-seat-heading">
              <strong>Seat Availability</strong>
              <span>{availableSeats} / {selectedBus.capacity} seats</span>
            </div>

            <div className="shuttle-seat-bar">
              <div
                className="shuttle-seat-progress"
                style={{
                  width: `${(availableSeats / selectedBus.capacity) * 100}%`,
                }}
              />
            </div>

            <p>
              {availableSeats > 0
                ? `${availableSeats} seats are currently available.`
                : "This shuttle is currently full."}
            </p>
          </div>

          <div className="shuttle-driver">
            <div className="shuttle-driver-avatar">👨‍✈️</div>
            <div>
              <span>Assigned Driver</span>
              <strong>{selectedBus.driver}</strong>
            </div>
          </div>
        </div>
      </section>

      <p className="shuttle-disclaimer">
        Demo information only. Shuttle positions, arrival times and seat counts
        are sample values and are not live GPS or booking information.
      </p>
    </div>
  );
}

export default ShuttleTracker;
