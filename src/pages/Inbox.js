import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Inbox.css";

function Inbox() {
  const navigate = useNavigate();

  const [emails, setEmails] = useState([]);
  const [selectedMail, setSelectedMail] = useState(null);
  const [view, setView] = useState("inbox");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) navigate("/");
    else setUser(storedUser);

    fetchEmails(storedUser);
  }, [view]);

  const fetchEmails = async (user) => {
    const url =
      view === "inbox"
        ? `http://localhost:5000/inbox/${user.email}`
        : `http://localhost:5000/sent/${user.email}`;

    const res = await axios.get(url);
    setEmails(res.data);
  };

  // ⭐ STAR
  const toggleStar = (id) => {
    setEmails((prev) =>
      prev.map((mail) =>
        mail._id === id ? { ...mail, starred: !mail.starred } : mail
      )
    );
  };

  // 🗑 DELETE
  const deleteMail = (id) => {
    setEmails((prev) => prev.filter((mail) => mail._id !== id));
  };

  const filteredEmails = emails.filter((mail) =>
    mail.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gmail-container">

      {/* SIDEBAR */}
      <div className="gmail-sidebar">
        <h2>MailHub</h2>

        <button onClick={() => navigate("/compose")} className="compose-btn">
          + Compose
        </button>

        <p onClick={() => setView("inbox")}>📥 Inbox</p>
        <p onClick={() => setView("sent")}>📤 Sent</p>

        <p
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
        >
          🚪 Logout
        </p>
      </div>

      {/* MAIN */}
      <div className="gmail-main">

        {/* TOP BAR */}
        <div className="gmail-top">
          <input
            placeholder="Search mail"
            onChange={(e) => setSearch(e.target.value)}
          />

          {user && (
            <div className="user-box">
              <span>{user.name}</span>
            </div>
          )}
        </div>

        {/* EMAIL LIST */}
        <div className="gmail-list">

          {filteredEmails.map((mail) => (
            <div
              key={mail._id}
              className="gmail-row"
              onClick={() => setSelectedMail(mail)}
            >

              {/* STAR */}
              <span
                className="star"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStar(mail._id);
                }}
              >
                {mail.starred ? "⭐" : "☆"}
              </span>

              {/* FROM */}
              <span className="from">{mail.from}</span>

              {/* SUBJECT */}
              <span className="subject">{mail.subject}</span>

              {/* DELETE */}
              <span
                className="delete"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteMail(mail._id);
                }}
              >
                🗑️
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* MAIL VIEW */}
      {selectedMail && (
        <div className="mail-view">

          <button onClick={() => setSelectedMail(null)}>⬅ Back</button>

          <h2>{selectedMail.subject}</h2>
          <p><b>From:</b> {selectedMail.from}</p>
          <p>{selectedMail.message}</p>

        </div>
      )}
    </div>
  );
}

export default Inbox;