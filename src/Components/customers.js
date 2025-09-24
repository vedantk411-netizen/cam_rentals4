import React, { useEffect, useState } from "react";
import axios from "axios";

const Customers = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/messages");
        setMessages(res.data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#0d0d0d]">
        <div className="w-10 h-10 border-4 border-[#ff6a00] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="dark-container">
      {/* Header */}
      <header className="header">
        <h1>📩 Customer Messages</h1>
      </header>

      {/* Messages Grid */}
      <div className="grid">
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div key={msg._id} className="card">
              {/* Avatar */}
              <div className="avatar">
                {msg.name ? msg.name.charAt(0).toUpperCase() : "?"}
              </div>

              <h2>{msg.name}</h2>
              <p className="muted">{msg.email}</p>
              <p className="message">{msg.message}</p>
              <p className="date">
                {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        ) : (
          <p className="no-data">No messages found.</p>
        )}
      </div>

      {/* Styles */}
      <style jsx>{`
        .dark-container {
          background: #0d0d0d;
          color: #fff;
          min-height: 100vh;
          padding: 2rem;
          font-family: "Inter", sans-serif;
        }

        .header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .header h1 {
          font-size: 2rem;
          background: linear-gradient(90deg, #ff6a00, #ee0979);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .card {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
          transition: transform 0.3s, box-shadow 0.3s;
          color: #fff;
          text-align: center;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 6px 20px rgba(255, 106, 0, 0.4);
        }

        .avatar {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6a00, #ee0979);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: bold;
          color: white;
          margin: 0 auto 1rem;
        }

        .muted {
          color: #bbb;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .message {
          font-size: 1rem;
          color: #ddd;
          margin-bottom: 1rem;
        }

        .date {
          font-size: 0.8rem;
          color: #888;
        }

        .no-data {
          text-align: center;
          color: #aaa;
          grid-column: span 3;
        }
      `}</style>
    </div>
  );
};

export default Customers;
