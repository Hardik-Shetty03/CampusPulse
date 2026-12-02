
import { useState } from "react";
import "./IssueReporting.css";

const initialReports = [
  {
    id: 1,
    title: "Water leakage near Block A",
    category: "Plumbing",
    location: "Block A - Ground Floor",
    description: "Water is leaking near the drinking water area.",
    status: "In Progress",
    date: "30 Nov 2026",
  },
  {
    id: 2,
    title: "Projector not working",
    category: "Electrical",
    location: "Room 204",
    description: "The classroom projector is not turning on.",
    status: "Submitted",
    date: "29 Nov 2026",
  },
  {
    id: 3,
    title: "Damaged classroom bench",
    category: "Furniture",
    location: "Block B - Room 105",
    description: "One of the classroom benches is damaged.",
    status: "Resolved",
    date: "27 Nov 2026",
  },
];

function IssueReporting() {
  const [reports, setReports] = useState(initialReports);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Maintenance");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState("");
  const [filter, setFilter] = useState("All");

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !location.trim() || !description.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    const newReport = {
      id: Date.now(),
      title,
      category,
      location,
      description,
      status: "Submitted",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      photo,
    };

    setReports((previous) => [newReport, ...previous]);

    setTitle("");
    setCategory("Maintenance");
    setLocation("");
    setDescription("");
    setPhoto("");

    alert("Your issue has been submitted successfully!");
  };

  const filteredReports =
    filter === "All"
      ? reports
      : reports.filter((report) => report.status === filter);

  const submitted = reports.filter(
    (report) => report.status === "Submitted"
  ).length;

  const inProgress = reports.filter(
    (report) => report.status === "In Progress"
  ).length;

  const resolved = reports.filter(
    (report) => report.status === "Resolved"
  ).length;

  return (
    <div className="issues-page">
      <div className="issues-header">
        <div>
          <span className="issues-eyebrow">CAMPUS CARE</span>
          <h1>Campus Issue Reporting</h1>
          <p>
            Help make your campus better. Report problems and track their
            progress.
          </p>
        </div>
        <div className="issues-header-icon">🛠️</div>
      </div>

      <div className="issues-demo-note">
        <span>ℹ️</span>
        Demo mode — reports are stored temporarily in this browser session.
      </div>

      <div className="issues-stats">
        <div className="issue-stat-card">
          <div className="issue-stat-icon purple">📋</div>
          <div>
            <span>Total Reports</span>
            <h2>{reports.length}</h2>
          </div>
        </div>

        <div className="issue-stat-card">
          <div className="issue-stat-icon orange">⏳</div>
          <div>
            <span>Submitted</span>
            <h2>{submitted}</h2>
          </div>
        </div>

        <div className="issue-stat-card">
          <div className="issue-stat-icon blue">🔧</div>
          <div>
            <span>In Progress</span>
            <h2>{inProgress}</h2>
          </div>
        </div>

        <div className="issue-stat-card">
          <div className="issue-stat-icon green">✅</div>
          <div>
            <span>Resolved</span>
            <h2>{resolved}</h2>
          </div>
        </div>
      </div>

      <div className="issues-content">
        <section className="issue-form-card">
          <div className="issue-section-heading">
            <div>
              <h2>Report a Problem</h2>
              <p>Provide details about the campus issue.</p>
            </div>
            <span className="issue-heading-icon">✏️</span>
          </div>

          <form onSubmit={handleSubmit} className="issue-form">
            <label>Issue Title *</label>
            <input
              type="text"
              placeholder="e.g. Water leakage in classroom"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Issue Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Maintenance</option>
              <option>Electrical</option>
              <option>Plumbing</option>
              <option>Cleanliness</option>
              <option>Furniture</option>
              <option>Internet / Wi-Fi</option>
              <option>Safety</option>
              <option>Other</option>
            </select>

            <label>Location *</label>
            <input
              type="text"
              placeholder="e.g. Block A, Room 204"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <label>Description *</label>
            <textarea
              placeholder="Describe the problem in detail..."
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <label>Attach Photo (Optional)</label>
            <div className="issue-upload">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                id="issue-photo"
              />
              <label htmlFor="issue-photo" className="issue-upload-label">
                📷 Choose an image
              </label>
              {photo && (
                <img
                  src={photo}
                  alt="Issue preview"
                  className="issue-photo-preview"
                />
              )}
            </div>

            <button type="submit" className="issue-submit-btn">
              Submit Issue <span>→</span>
            </button>
          </form>
        </section>

        <section className="issue-reports-card">
          <div className="issue-section-heading">
            <div>
              <h2>Reported Issues</h2>
              <p>Track the progress of campus complaints.</p>
            </div>
            <span className="issue-heading-icon">📍</span>
          </div>

          <div className="issue-filters">
            {["All", "Submitted", "In Progress", "Resolved"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="issue-report-list">
            {filteredReports.length === 0 ? (
              <div className="issue-empty">
                <span>📭</span>
                <h3>No reports found</h3>
                <p>There are no issues in this category yet.</p>
              </div>
            ) : (
              filteredReports.map((report) => (
                <article className="issue-report-item" key={report.id}>
                  <div className="issue-report-top">
                    <div className="issue-report-icon">🔔</div>
                    <span
                      className={`issue-status ${report.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <h3>{report.title}</h3>
                  <p className="issue-report-description">
                    {report.description}
                  </p>

                  {report.photo && (
                    <img
                      src={report.photo}
                      alt="Reported problem"
                      className="issue-report-photo"
                    />
                  )}

                  <div className="issue-report-meta">
                    <span>📂 {report.category}</span>
                    <span>📍 {report.location}</span>
                    <span>🗓️ {report.date}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default IssueReporting;
