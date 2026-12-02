
import { useState } from "react";
import "./AcademicAssistant.css";

const initialAssignments = [
  { id: 1, title: "Data Structures Assignment", subject: "Computer Science", due: "2026-12-03", priority: "High", completed: false },
  { id: 2, title: "Database Lab Record", subject: "DBMS", due: "2026-12-05", priority: "Medium", completed: false },
  { id: 3, title: "Operating Systems Notes", subject: "Operating Systems", due: "2026-12-08", priority: "Low", completed: true },
  { id: 4, title: "Mathematics Problem Set", subject: "Mathematics", due: "2026-12-10", priority: "High", completed: false },
];

const timetable = [
  { day: "Monday", classes: [{ time: "09:00 - 10:00", subject: "Data Structures", room: "Room 201", color: "blue" }, { time: "10:00 - 11:00", subject: "Database Systems", room: "Lab 2", color: "purple" }, { time: "11:30 - 12:30", subject: "Mathematics", room: "Room 105", color: "green" }] },
  { day: "Tuesday", classes: [{ time: "09:00 - 10:00", subject: "Operating Systems", room: "Room 203", color: "orange" }, { time: "10:00 - 11:00", subject: "Data Structures", room: "Room 201", color: "blue" }, { time: "11:30 - 12:30", subject: "Computer Networks", room: "Room 106", color: "teal" }] },
  { day: "Wednesday", classes: [{ time: "09:00 - 10:00", subject: "Mathematics", room: "Room 105", color: "green" }, { time: "10:00 - 12:00", subject: "Database Lab", room: "Lab 2", color: "purple" }] },
  { day: "Thursday", classes: [{ time: "09:00 - 10:00", subject: "Computer Networks", room: "Room 106", color: "teal" }, { time: "10:00 - 11:00", subject: "Operating Systems", room: "Room 203", color: "orange" }, { time: "11:30 - 12:30", subject: "Data Structures", room: "Room 201", color: "blue" }] },
  { day: "Friday", classes: [{ time: "09:00 - 10:00", subject: "Database Systems", room: "Room 201", color: "purple" }, { time: "10:00 - 11:00", subject: "Mathematics", room: "Room 105", color: "green" }] },
];

const exams = [
  { subject: "Data Structures", date: "2026-12-15", time: "09:30 AM", venue: "Exam Hall 1" },
  { subject: "Database Systems", date: "2026-12-18", time: "09:30 AM", venue: "Exam Hall 2" },
  { subject: "Operating Systems", date: "2026-12-21", time: "09:30 AM", venue: "Exam Hall 1" },
];

function AcademicAssistant() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [assignments, setAssignments] = useState(initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDue, setNewDue] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  const pending = assignments.filter((item) => !item.completed).length;
  const completed = assignments.filter((item) => item.completed).length;
  const todayClasses = timetable.find((item) => item.day === selectedDay);

  const toggleAssignment = (id) => {
    setAssignments((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const addAssignment = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSubject.trim() || !newDue) return;

    setAssignments((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTitle.trim(),
        subject: newSubject.trim(),
        due: newDue,
        priority: newPriority,
        completed: false,
      },
    ]);

    setNewTitle("");
    setNewSubject("");
    setNewDue("");
    setNewPriority("Medium");
    setShowForm(false);
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="academic-page">
      <div className="academic-header">
        <div>
          <span className="academic-eyebrow">STUDENT PRODUCTIVITY</span>
          <h1>Academic Assistant 📚</h1>
          <p>Keep your classes, assignments and exams organised.</p>
        </div>
        <span className="academic-demo">DEMO DATA</span>
      </div>

      <section className="academic-stats">
        <div className="academic-stat">
          <span>📖</span>
          <div><p>Weekly Subjects</p><h2>05</h2></div>
        </div>
        <div className="academic-stat">
          <span>📝</span>
          <div><p>Pending Assignments</p><h2>{pending}</h2></div>
        </div>
        <div className="academic-stat">
          <span>✅</span>
          <div><p>Completed</p><h2>{completed}</h2></div>
        </div>
        <div className="academic-stat">
          <span>🗓️</span>
          <div><p>Upcoming Exams</p><h2>{exams.length}</h2></div>
        </div>
      </section>

      <div className="academic-tabs">
        {[
          ["overview", "📊 Overview"],
          ["timetable", "📅 Timetable"],
          ["assignments", "📝 Assignments"],
          ["exams", "🎓 Exams"],
        ].map(([tab, label]) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="academic-overview">
          <section className="academic-panel">
            <div className="academic-panel-heading">
              <div><h2>Today's Classes</h2><p>Select a day to view its classes.</p></div>
              <select value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
                {timetable.map((item) => <option key={item.day}>{item.day}</option>)}
              </select>
            </div>
            {todayClasses.classes.map((item, index) => (
              <div className={`academic-class ${item.color}`} key={index}>
                <div className="academic-class-time">{item.time}</div>
                <div><h3>{item.subject}</h3><p>📍 {item.room}</p></div>
              </div>
            ))}
          </section>

          <section className="academic-panel">
            <div className="academic-panel-heading">
              <div><h2>Upcoming Assignments</h2><p>Stay ahead of your deadlines.</p></div>
              <button className="academic-text-button" onClick={() => setActiveTab("assignments")}>View all →</button>
            </div>
            {assignments.filter((item) => !item.completed).slice(0, 4).map((item) => (
              <div className="academic-upcoming" key={item.id}>
                <div><h3>{item.title}</h3><p>{item.subject}</p></div>
                <span>{formatDate(item.due)}</span>
              </div>
            ))}
            {pending === 0 && <p className="academic-empty">All assignments completed!</p>}
          </section>
        </div>
      )}

      {activeTab === "timetable" && (
        <section className="academic-panel">
          <div className="academic-panel-heading">
            <div><h2>Weekly Timetable</h2><p>Sample class schedule.</p></div>
          </div>
          <div className="academic-day-selector">
            {timetable.map((item) => (
              <button key={item.day} className={selectedDay === item.day ? "selected" : ""} onClick={() => setSelectedDay(item.day)}>
                {item.day.slice(0, 3)}
              </button>
            ))}
          </div>
          <h3 className="academic-selected-day">{selectedDay}</h3>
          {todayClasses.classes.map((item, index) => (
            <div className={`academic-class ${item.color}`} key={index}>
              <div className="academic-class-time">{item.time}</div>
              <div><h3>{item.subject}</h3><p>📍 {item.room}</p></div>
            </div>
          ))}
        </section>
      )}

      {activeTab === "assignments" && (
        <section className="academic-panel">
          <div className="academic-panel-heading">
            <div><h2>Assignments</h2><p>Manage your academic tasks.</p></div>
            <button className="academic-add-button" onClick={() => setShowForm(!showForm)}>
              {showForm ? "Cancel" : "+ Add Assignment"}
            </button>
          </div>

          {showForm && (
            <form className="academic-form" onSubmit={addAssignment}>
              <input placeholder="Assignment title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
              <input placeholder="Subject" value={newSubject} onChange={(e) => setNewSubject(e.target.value)} required />
              <label>Due date<input type="date" value={newDue} onChange={(e) => setNewDue(e.target.value)} required /></label>
              <label>Priority
                <select value={newPriority} onChange={(e) => setNewPriority(e.target.value)}>
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </label>
              <button type="submit">Save Assignment</button>
            </form>
          )}

          <div className="academic-assignment-list">
            {assignments.map((item) => (
              <div className={`academic-assignment ${item.completed ? "is-completed" : ""}`} key={item.id}>
                <input type="checkbox" checked={item.completed} onChange={() => toggleAssignment(item.id)} />
                <div className="academic-assignment-info">
                  <h3>{item.title}</h3>
                  <p>{item.subject} · Due {formatDate(item.due)}</p>
                </div>
                <span className={`academic-priority ${item.priority.toLowerCase()}`}>{item.priority}</span>
                <span className="academic-task-status">{item.completed ? "Completed" : "Pending"}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === "exams" && (
        <section className="academic-panel">
          <div className="academic-panel-heading">
            <div><h2>Upcoming Examinations</h2><p>Keep track of your exam schedule.</p></div>
          </div>
          {exams.map((exam) => (
            <div className="academic-exam-card" key={exam.subject}>
              <div className="academic-exam-icon">🎓</div>
              <div className="academic-exam-info">
                <h3>{exam.subject}</h3>
                <p>📅 {formatDate(exam.date)} · {exam.time}</p>
                <p>📍 {exam.venue}</p>
              </div>
              <span>Scheduled</span>
            </div>
          ))}
        </section>
      )}

      <p className="academic-disclaimer">
        Demo mode · Timetable, assignments and examination dates are sample data stored in this browser session.
      </p>
    </div>
  );
}

export default AcademicAssistant;
