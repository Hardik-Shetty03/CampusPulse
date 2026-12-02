
import { useState } from "react";
import "./NoticeAssistant.css";

const initialNotices = [
  {
    id: 1,
    title: "Mid Semester Examination Schedule",
    category: "Exams",
    date: "30 Nov 2026",
    deadline: "10 Dec 2026",
    content:
      "Mid semester examinations will commence from 10 December 2026. Students must carry their college ID cards and arrive at the examination hall 15 minutes before the examination.",
    summary:
      "Mid semester examinations begin on 10 December 2026. Students must carry their ID cards and arrive early.",
    priority: "High",
  },
  {
    id: 2,
    title: "Technical Fest Registration",
    category: "Events",
    date: "29 Nov 2026",
    deadline: "05 Dec 2026",
    content:
      "Registrations are open for the annual technical fest. Interested students can register through their department coordinators before 5 December 2026.",
    summary:
      "Registration for the annual technical fest is open. Students should register through department coordinators before 5 December.",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Assignment Submission Reminder",
    category: "Academics",
    date: "28 Nov 2026",
    deadline: "03 Dec 2026",
    content:
      "All students must submit their pending assignments to the respective subject faculty by 3 December 2026.",
    summary:
      "Students must submit pending assignments to their subject faculty by 3 December 2026.",
    priority: "High",
  },
];

function NoticeAssistant() {
  const [notices, setNotices] = useState(initialNotices);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [content, setContent] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [generatedSummary, setGeneratedSummary] = useState("");
  const [generatedDates, setGeneratedDates] = useState([]);
  const [priority, setPriority] = useState("Medium");
  const [uploadedFile, setUploadedFile] = useState("");

  const extractDates = (text) => {
    const pattern =
      /\b\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}\b|\b\d{1,2}[-/]\d{1,2}[-/]\d{4}\b/gi;

    return [...new Set(text.match(pattern) || [])];
  };

  const generateSummary = (text) => {
    const cleanText = text.replace(/\s+/g, " ").trim();

    if (!cleanText) {
      return "";
    }

    const sentences = cleanText.match(/[^.!?]+[.!?]?/g) || [cleanText];

    return sentences.slice(0, 2).join(" ").trim();
  };

  const handleAnalyze = () => {
    if (!content.trim()) {
      alert("Please enter notice content first.");
      return;
    }

    setGeneratedSummary(generateSummary(content));
    setGeneratedDates(extractDates(content));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter the notice title and content.");
      return;
    }

    const summary = generateSummary(content);
    const dates = extractDates(content);

    const newNotice = {
      id: Date.now(),
      title,
      category,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      deadline: dates[0] || "Not specified",
      content,
      summary,
      priority,
    };

    setNotices((previous) => [newNotice, ...previous]);
    setTitle("");
    setCategory("General");
    setContent("");
    setPriority("Medium");
    setGeneratedSummary("");
    setGeneratedDates([]);
    setUploadedFile("");

    alert("Notice added successfully!");
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadedFile(file.name);

    if (file.type.startsWith("text/")) {
      const reader = new FileReader();

      reader.onload = () => {
        setContent(String(reader.result || ""));
      };

      reader.readAsText(file);
    } else {
      alert(
        "File selected. For this frontend demo, please paste the document text into the notice content box."
      );
    }
  };

  const filteredNotices = notices.filter((notice) => {
    const matchesFilter =
      filter === "All" || notice.category === filter;

    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.content.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const upcomingCount = notices.filter(
    (notice) => notice.deadline !== "Not specified"
  ).length;

  return (
    <div className="notice-page">
      <div className="notice-header">
        <div>
          <span className="notice-eyebrow">SMART CAMPUS UPDATES</span>
          <h1>AI Notice Assistant</h1>
          <p>
            Understand college circulars, summarize notices and identify
            important deadlines in one place.
          </p>
        </div>

        <div className="notice-header-icon">📢</div>
      </div>

      <div className="notice-demo-note">
        ℹ️ Demo mode — summaries and date extraction use simple frontend
        text processing. Real AI analysis and document reading will be
        connected through the backend later.
      </div>

      <div className="notice-stats">
        <div className="notice-stat-card">
          <span>📄</span>
          <div>
            <p>Total Notices</p>
            <h2>{notices.length}</h2>
          </div>
        </div>

        <div className="notice-stat-card">
          <span>📅</span>
          <div>
            <p>Notices with Dates</p>
            <h2>{upcomingCount}</h2>
          </div>
        </div>

        <div className="notice-stat-card">
          <span>⚡</span>
          <div>
            <p>High Priority</p>
            <h2>
              {notices.filter((n) => n.priority === "High").length}
            </h2>
          </div>
        </div>
      </div>

      <div className="notice-layout">
        <section className="notice-create-card">
          <div className="notice-section-heading">
            <div>
              <h2>Add New Notice</h2>
              <p>Enter a college circular or announcement.</p>
            </div>
            <span>✏️</span>
          </div>

          <form className="notice-form" onSubmit={handleSubmit}>
            <label>Notice Title *</label>
            <input
              type="text"
              placeholder="Enter notice title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General</option>
              <option>Exams</option>
              <option>Events</option>
              <option>Academics</option>
              <option>Placements</option>
              <option>Administration</option>
            </select>

            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <label>Upload Notice File (Optional)</label>
            <div className="notice-upload">
              <input
                type="file"
                id="notice-file"
                accept=".txt,.pdf,.doc,.docx"
                onChange={handleFile}
              />
              <label htmlFor="notice-file">
                📎 Choose notice document
              </label>

              {uploadedFile && (
                <p className="notice-file-name">📄 {uploadedFile}</p>
              )}
            </div>

            <label>Notice Content *</label>
            <textarea
              rows="7"
              placeholder="Paste the college notice or circular content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <button
              type="button"
              className="notice-analyze-btn"
              onClick={handleAnalyze}
            >
              ✨ Analyze Notice
            </button>

            {generatedSummary && (
              <div className="notice-analysis-result">
                <h3>✨ Demo Summary</h3>
                <p>{generatedSummary}</p>

                <h3>📅 Detected Dates</h3>

                {generatedDates.length > 0 ? (
                  <div className="notice-detected-dates">
                    {generatedDates.map((date) => (
                      <span key={date}>{date}</span>
                    ))}
                  </div>
                ) : (
                  <p>No dates detected in the notice.</p>
                )}
              </div>
            )}

            <button type="submit" className="notice-submit-btn">
              Publish Notice <span>→</span>
            </button>
          </form>
        </section>

        <section className="notice-list-card">
          <div className="notice-section-heading">
            <div>
              <h2>Campus Notices</h2>
              <p>Browse announcements and important updates.</p>
            </div>
            <span>📋</span>
          </div>

          <input
            className="notice-search"
            type="text"
            placeholder="Search notices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="notice-filters">
            {[
              "All",
              "Exams",
              "Events",
              "Academics",
              "General",
            ].map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="notice-list">
            {filteredNotices.length === 0 ? (
              <div className="notice-empty">
                <span>📭</span>
                <h3>No notices found</h3>
                <p>Try another category or search.</p>
              </div>
            ) : (
              filteredNotices.map((notice) => (
                <article className="notice-item" key={notice.id}>
                  <div className="notice-item-top">
                    <span className="notice-category">
                      {notice.category}
                    </span>

                    <span
                      className={`notice-priority ${notice.priority.toLowerCase()}`}
                    >
                      {notice.priority} Priority
                    </span>
                  </div>

                  <h3>{notice.title}</h3>
                  <p>{notice.summary}</p>

                  <div className="notice-meta">
                    <span>🗓️ Published: {notice.date}</span>
                    <span>⏰ Deadline: {notice.deadline}</span>
                  </div>

                  <button
                    type="button"
                    className="notice-view-btn"
                    onClick={() => setSelectedNotice(notice)}
                  >
                    View Full Notice →
                  </button>
                </article>
              ))
            )}
          </div>
        </section>
      </div>

      {selectedNotice && (
        <div
          className="notice-modal-backdrop"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="notice-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="notice-modal-close"
              type="button"
              onClick={() => setSelectedNotice(null)}
            >
              ✕
            </button>

            <span className="notice-category">
              {selectedNotice.category}
            </span>

            <h2>{selectedNotice.title}</h2>

            <p className="notice-modal-date">
              Published: {selectedNotice.date}
            </p>

            <h3>Notice Content</h3>
            <p>{selectedNotice.content}</p>

            <h3>Summary</h3>
            <p>{selectedNotice.summary}</p>

            <h3>Important Deadline</h3>
            <p>{selectedNotice.deadline}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default NoticeAssistant;
