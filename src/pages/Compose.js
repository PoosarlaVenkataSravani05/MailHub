import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Compose.css";

function Compose() {
  const navigate = useNavigate();

  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    setFile(e.target.files[0]);
  };

  const removeFile = () => {
    setFile(null);
  };

  const sendMail = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!to || !subject || !message) {
      alert("All fields required");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("from", user.email);
      formData.append("to", to);
      formData.append("subject", subject);
      formData.append("message", message);
      if (file) formData.append("file", file);

      await axios.post("http://localhost:5000/send", formData);

      setLoading(false);
      navigate("/inbox");

    } catch (err) {
      console.log(err);
      alert("Failed to send");
      setLoading(false);
    }
  };

  return (
    <div className="split-container">

      {/* LEFT: COMPOSE */}
      <div className="compose-left">

        <h2>Compose Mail</h2>

        <input
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {/* FILE */}
        <div className="file-section">
          <input type="file" onChange={handleFile} />

          {file && (
            <div className="file-preview">
              <span>{file.name}</span>
              <button onClick={removeFile}>❌</button>
            </div>
          )}
        </div>

        {/* BUTTON */}
        {loading ? (
          <p>📤 Sending...</p>
        ) : (
          <button onClick={sendMail}>Send</button>
        )}

      </div>

      {/* RIGHT: LIVE PREVIEW */}
      <div className="preview-right">

        <div className="preview-box">
          <h3>{subject || "No Subject"}</h3>

          <p className="preview-from">
            From: You
          </p>

          <p className="preview-to">
            To: {to || "recipient@email.com"}
          </p>

          <hr />

          <div className="preview-message">
            {message || "Your message will appear here..."}
          </div>

          {file && (
            <div className="preview-attachment">
              📎 {file.name}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Compose;