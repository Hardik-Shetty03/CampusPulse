
import { useState } from "react";
import "./App.css";

import SpaceFinder from "./SpaceFinder";
import ShuttleTracker from "./ShuttleTracker";
import SmartCanteen from "./SmartCanteen";
import AcademicAssistant from "./AcademicAssistant";
import IssueReporting from "./IssueReporting";
import LostFound from "./LostFound";
import NoticeAssistant from "./NoticeAssistant";

const features = [
  {
    icon: "🏫",
    title: "Smart Space Finder",
    description: "Find available classrooms, labs, library seats and study spaces.",
    page: "spaces",
    color: "blue",
  },
  {
    icon: "🚌",
    title: "Campus Shuttle Tracker",
    description: "Track campus buses, routes, estimated arrival and seat availability.",
    page: "shuttle",
    color: "green",
  },
  {
    icon: "🍔",
    title: "Smart Canteen",
    description: "Explore menus, order food and track your canteen orders.",
    page: "canteen",
    color: "orange",
  },
  {
    icon: "📚",
    title: "Academic Assistant",
    description: "Manage your timetable, assignments, exams and reminders.",
    page: "academic",
    color: "purple",
  },
  {
    icon: "🛠️",
    title: "Campus Issue Reporting",
    description: "Report campus problems and track their resolution status.",
    page: "issues",
    color: "red",
  },
  {
    icon: "🔍",
    title: "AI Lost & Found",
    description: "Report lost or found belongings and discover possible matches.",
    page: "lost",
    color: "teal",
  },
  {
    icon: "📢",
    title: "AI Notice Assistant",
    description: "Understand campus notices, summaries, important dates and deadlines.",
    page: "notices",
    color: "yellow",
  },
];

const navigation = [
  { icon: "🏠", label: "Dashboard", page: "dashboard" },
  { icon: "🏫", label: "Space Finder", page: "spaces" },
  { icon: "🚌", label: "Shuttle Tracker", page: "shuttle" },
  { icon: "🍔", label: "Smart Canteen", page: "canteen" },
  { icon: "📚", label: "Academics", page: "academic" },
  { icon: "🛠️", label: "Report Issues", page: "issues" },
  { icon: "🔍", label: "Lost & Found", page: "lost" },
  { icon: "📢", label: "Notice Assistant", page: "notices" },
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const selectedFeature = features.find(
    (feature) => feature.page === activePage
  );

  function renderPage() {
    switch (activePage) {
      case "spaces":
        return <SpaceFinder />;

      case "shuttle":
        return <ShuttleTracker />;

      case "canteen":
        return <SmartCanteen />;

      case "academic":
        return <AcademicAssistant />;

      case "issues":
        return <IssueReporting />;

      case "lost":
        return <LostFound />;

      case "notices":
        return <NoticeAssistant />;

      default:
        return (
          <>
            <section className="welcome">
              <div>
                <span className="welcome-tag">
                  SMART CAMPUS MANAGEMENT PLATFORM
                </span>

                <h1>Welcome to CampusPulse 👋</h1>

                <p>
                  Your smart campus companion. Find spaces, track shuttles,
                  manage academics and access all your campus services in
                  one place.
                </p>
              </div>

              <div className="welcome-art">🎓</div>
            </section>

            <section className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE YOUR CAMPUS</span>
                <h2>Campus Services</h2>
                <p>
                  Everything you need for a smarter campus experience.
                </p>
              </div>

              <span className="feature-count">
                {features.length} Services
              </span>
            </section>

            <div className="feature-grid">
              {features.map((feature) => (
                <div
                  className={`feature-card ${feature.color}`}
                  key={feature.page}
                >
                  <div className="feature-icon">{feature.icon}</div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <button
                    className="feature-action"
                    onClick={() => setActivePage(feature.page)}
                  >
                    Explore service <span>→</span>
                  </button>
                </div>
              ))}
            </div>

            <footer className="footer">
              <span>CampusPulse — Making campus life smarter and simpler.</span>
              <span>Smart Campus Platform</span>
            </footer>
          </>
        );
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🎓</div>

          <div>
            <h2>CampusPulse</h2>
            <span>SMART CAMPUS</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.page}
              className={`nav-link ${
                activePage === item.page ? "active" : ""
              }`}
              onClick={() => setActivePage(item.page)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="online-dot"></span>
          CampusPulse Demo
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">CAMPUS WORKSPACE / OVERVIEW</p>
            <h2>
              {activePage === "dashboard"
                ? "Dashboard"
                : selectedFeature?.title || "CampusPulse"}
            </h2>
          </div>

          <div className="profile">
            <div className="profile-avatar">S</div>
            <div>
              <strong>Student</strong>
              <span>Campus Member</span>
            </div>
          </div>
        </header>

        {renderPage()}
      </main>
    </div>
  );
}

export default App;
