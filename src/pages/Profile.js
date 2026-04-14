import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    inbox: 0,
    sent: 0,
    drafts: 0,
  });
  const [recent, setRecent] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/");
    } else {
      setUser(storedUser);
      fetchStats(storedUser);
    }
  }, []);

  const fetchStats = async (user) => {
    try {
      const inbox = await axios.get(`http://localhost:5000/inbox/${user.email}`);
      const sent = await axios.get(`http://localhost:5000/sent/${user.email}`);
      const drafts = await axios.get(`http://localhost:5000/draft/${user.email}`);

      setStats({
        inbox: inbox.data.length,
        sent: sent.data.length,
        drafts: drafts.data.length,
      });

      setRecent(inbox.data.slice(0, 3)); // last 3 emails
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={`profile-container ${darkMode ? "dark" : ""}`}>

      {/* TOP BAR */}
      <div className="profile-top">
        <h2>Dashboard</h2>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀" : "🌙"}
        </button>
      </div>

      <div className="profile-grid">

        {/* USER CARD */}
        <div className="card user-card">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h3>{user?.name}</h3>
          <p>{user?.email}</p>

          <button onClick={() => navigate("/compose")}>
            ✉️ Compose
          </button>
        </div>

        {/* STATS */}
        <div className="card stats">
          <h3>Email Stats</h3>

          <div className="stat-box">
            <p>📥 Inbox</p>
            <h2>{stats.inbox}</h2>
          </div>

          <div className="stat-box">
            <p>📤 Sent</p>
            <h2>{stats.sent}</h2>
          </div>

          <div className="stat-box">
            <p>📄 Drafts</p>
            <h2>{stats.drafts}</h2>
          </div>
        </div>

        {/* RECENT EMAILS */}
        <div className="card recent">
          <h3>Recent Emails</h3>

          {recent.map((mail) => (
            <div key={mail._id} className="recent-item">
              <strong>{mail.subject}</strong>
              <p>{mail.message.slice(0, 40)}...</p>
            </div>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="card actions">
          <h3>Quick Actions</h3>

          <button onClick={() => navigate("/inbox")}>
            📥 Open Inbox
          </button>

          <button onClick={() => navigate("/compose")}>
            ✉️ Compose Mail
          </button>

          <button
            className="logout"
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            🚪 Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;