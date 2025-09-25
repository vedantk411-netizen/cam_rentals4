// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const UserPhotographers = () => {
//   const [photographers, setPhotographers] = useState([]);
//   const [reviews, setReviews] = useState({});
//   const [allReviews, setAllReviews] = useState({});
//   const [search, setSearch] = useState("");

//   // Fetch photographers
//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/photographers")
//       .then((res) => setPhotographers(res.data))
//       .catch((err) => console.error("Error fetching photographers:", err));
//   }, []);

//   // Fetch reviews per photographer
//   useEffect(() => {
//     photographers.forEach((p) => {
//       axios
//         .get(`http://localhost:5000/api/photographers/${p._id}/reviews`)
//         .then((res) => {
//           setAllReviews((prev) => ({ ...prev, [p._id]: res.data }));
//         })
//         .catch((err) => console.error("Error fetching reviews:", err));
//     });
//   }, [photographers]);

//   const handleReviewChange = (photographerId, text) => {
//     setReviews({ ...reviews, [photographerId]: text });
//   };

//   const submitReview = async (photographerId) => {
//     const reviewText = reviews[photographerId];
//     if (!reviewText) return alert("Please write a review first!");

//     try {
//       const res = await axios.post(
//         `http://localhost:5000/api/photographers/${photographerId}/reviews`,
//         {
//           userName: "Anonymous",
//           comment: reviewText,
//           rating: 0,
//         }
//       );

//       setAllReviews((prev) => ({
//         ...prev,
//         [photographerId]: [...(prev[photographerId] || []), res.data],
//       }));
//       setReviews({ ...reviews, [photographerId]: "" });
//     } catch (err) {
//       console.error(err);
//       alert("Failed to submit review.");
//     }
//   };

//   const filteredPhotographers = photographers.filter(
//     (p) =>
//       p.name.toLowerCase().includes(search.toLowerCase()) ||
//       (p.specialization || "").toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="dark-container">
//       {/* Header */}
//       <header className="header">
//         <h1>📸 Find Your Photographer</h1>
//         <input
//           type="text"
//           placeholder="Search photographers..."
//           className="search-bar"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </header>

//       {/* Photographer Grid */}
//       <div className="grid">
//         {filteredPhotographers.length > 0 ? (
//           filteredPhotographers.map((p) => (
//             <div key={p._id} className="card">
//               {/* Photographer Avatar */}
//               <div className="avatar">{p.name.charAt(0).toUpperCase()}</div>
//               <h2>{p.name}</h2>
//               <p className="muted">{p.specialization || "General Photographer"}</p>
//               <p>📞 {p.phone}</p>
//               <p>✉️ {p.email}</p>

//               {p.portfolioUrl && (
//                 <a
//                   href={p.portfolioUrl}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="btn"
//                 >
//                   View Portfolio
//                 </a>
//               )}

//               {/* Review Input */}
//               <textarea
//                 className="review-input"
//                 placeholder="Write a review..."
//                 value={reviews[p._id] || ""}
//                 onChange={(e) => handleReviewChange(p._id, e.target.value)}
//                 rows={2}
//               />
//               <button className="btn submit" onClick={() => submitReview(p._id)}>
//                 Submit Review
//               </button>

//               {/* Reviews Section */}
//               {allReviews[p._id] && allReviews[p._id].length > 0 && (
//                 <div className="reviews">
//                   <h3>Reviews</h3>
//                   <ul>
//                     {allReviews[p._id].map((r) => (
//                       <li key={r._id} className="review-item">
//                         <div className="review-avatar">
//                           {r.userName.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                           <strong>{r.userName}</strong>
//                           <p>{r.comment}</p>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="no-data">No photographers found.</p>
//         )}
//       </div>

//       {/* Styles */}
//       <style jsx>{`
//         .dark-container {
//           background: #0d0d0d;
//           color: #fff; /* default text white */
//           min-height: 100vh;
//           padding: 2rem;
//           font-family: "Inter", sans-serif;
//         }

//         .header {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 1rem;
//           margin-bottom: 2rem;
//         }

//         .header h1 {
//           background: linear-gradient(90deg, #ff6a00, #ee0979);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .search-bar {
//           background: #1a1a1a;
//           border: 1px solid #333;
//           color: #fff;
//           padding: 0.6rem 1rem;
//           border-radius: 25px;
//           width: 100%;
//           max-width: 400px;
//           outline: none;
//           transition: border 0.3s;
//         }
//         .search-bar:focus {
//           border-color: #ff6a00;
//         }

//         .grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 2rem;
//         }

//         .card {
//           background: #1a1a1a;
//           border-radius: 12px;
//           padding: 1.5rem;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
//           transition: transform 0.3s, box-shadow 0.3s;
//           color: #fff; /* ensure text inside is white */
//         }
//         .card:hover {
//           transform: translateY(-6px);
//           box-shadow: 0 6px 20px rgba(255, 106, 0, 0.4);
//         }

//         .avatar {
//           width: 70px;
//           height: 70px;
//           border-radius: 50%;
//           background: linear-gradient(135deg, #ff6a00, #ee0979);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 28px;
//           font-weight: bold;
//           color: white;
//           margin: 0 auto 1rem;
//         }

//         .muted {
//           color: #bbb;
//           font-size: 0.9rem;
//           margin-bottom: 0.5rem;
//         }

//         .btn {
//           display: inline-block;
//           margin: 0.5rem 0;
//           padding: 0.5rem 1rem;
//           border-radius: 6px;
//           background: linear-gradient(135deg, #ff6a00, #ee0979);
//           color: white !important;
//           font-weight: bold;
//           border: none;
//           cursor: pointer;
//           text-decoration: none;
//           transition: opacity 0.3s;
//         }
//         .btn:hover {
//           opacity: 0.85;
//         }

//         .btn.submit {
//           width: 100%;
//           margin-top: 0.5rem;
//         }

//         .review-input {
//           width: 100%;
//           background: #111;
//           border: 1px solid #333;
//           border-radius: 6px;
//           padding: 0.5rem;
//           color: #fff;
//           resize: none;
//           margin-top: 1rem;
//         }

//         .reviews {
//           margin-top: 1rem;
//           max-height: 150px;
//           overflow-y: auto;
//           padding: 0.5rem;
//           border-top: 1px solid #333;
//         }

//         .reviews h3 {
//           font-size: 1rem;
//           margin-bottom: 0.5rem;
//           color: #ff6a00;
//         }

//         .review-item {
//           display: flex;
//           gap: 0.5rem;
//           margin-bottom: 0.5rem;
//           align-items: flex-start;
//           color: #fff;
//         }

//         .review-avatar {
//           width: 35px;
//           height: 35px;
//           border-radius: 50%;
//           background: #ff6a00;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 14px;
//           font-weight: bold;
//           color: white;
//         }

//         .review-item p {
//           margin: 0;
//           font-size: 0.9rem;
//           color: #ddd;
//         }

//         .no-data {
//           text-align: center;
//           color: #aaa;
//           grid-column: span 3;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default UserPhotographers;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserPhotographers = () => {
  const [photographers, setPhotographers] = useState([]);
  const [reviews, setReviews] = useState({});
  const [allReviews, setAllReviews] = useState({});
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Fetch photographers
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/photographers")
      .then((res) => setPhotographers(res.data))
      .catch((err) => console.error("Error fetching photographers:", err));
  }, []);

  // Fetch reviews per photographer
  useEffect(() => {
    photographers.forEach((p) => {
      axios
        .get(`http://localhost:5000/api/photographers/${p._id}/reviews`)
        .then((res) => {
          setAllReviews((prev) => ({ ...prev, [p._id]: res.data }));
        })
        .catch((err) => console.error("Error fetching reviews:", err));
    });
  }, [photographers]);

  const handleReviewChange = (photographerId, text) => {
    setReviews({ ...reviews, [photographerId]: text });
  };

  const submitReview = async (photographerId) => {
    const reviewText = reviews[photographerId];
    if (!reviewText) return alert("Please write a review first!");

    try {
      const res = await axios.post(
        `http://localhost:5000/api/photographers/${photographerId}/reviews`,
        {
          userName: "Anonymous",
          comment: reviewText,
          rating: 0,
        }
      );

      setAllReviews((prev) => ({
        ...prev,
        [photographerId]: [...(prev[photographerId] || []), res.data],
      }));
      setReviews({ ...reviews, [photographerId]: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to submit review.");
    }
  };

  const filteredPhotographers = photographers.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.specialization || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dark-container">
      {/* Header */}
      <header className="header">
        <h1>📸 Find Your Photographer</h1>
        <input
          type="text"
          placeholder="Search photographers..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {/* Register Photographer Button */}
        <button
          className="btn register-btn"
          onClick={() => navigate("/photographer")}
        >
          Register as Photographer
        </button>
      </header>

      {/* Photographer Grid */}
      <div className="grid">
        {filteredPhotographers.length > 0 ? (
          filteredPhotographers.map((p) => (
            <div key={p._id} className="card">
              {/* Photographer Avatar */}
              <div className="avatar">{p.name.charAt(0).toUpperCase()}</div>
              <h2>{p.name}</h2>
              <p className="muted">{p.specialization || "General Photographer"}</p>
              <p>📞 {p.phone}</p>
              <p>✉️ {p.email}</p>

              {p.portfolioUrl && (
                <a
                  href={p.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  View Portfolio
                </a>
              )}

              {/* Review Input */}
              <textarea
                className="review-input"
                placeholder="Write a review..."
                value={reviews[p._id] || ""}
                onChange={(e) => handleReviewChange(p._id, e.target.value)}
                rows={2}
              />
              <button className="btn submit" onClick={() => submitReview(p._id)}>
                Submit Review
              </button>

              {/* Reviews Section */}
              {allReviews[p._id] && allReviews[p._id].length > 0 && (
                <div className="reviews">
                  <h3>Reviews</h3>
                  <ul>
                    {allReviews[p._id].map((r) => (
                      <li key={r._id} className="review-item">
                        <div className="review-avatar">
                          {r.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{r.userName}</strong>
                          <p>{r.comment}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="no-data">No photographers found.</p>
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
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .header h1 {
          background: linear-gradient(90deg, #ff6a00, #ee0979);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .search-bar {
          background: #1a1a1a;
          border: 1px solid #333;
          color: #fff;
          padding: 0.6rem 1rem;
          border-radius: 25px;
          width: 100%;
          max-width: 400px;
          outline: none;
          transition: border 0.3s;
        }
        .search-bar:focus {
          border-color: #ff6a00;
        }

        .register-btn {
          margin-top: 1rem;
          padding: 0.7rem 1.5rem;
          border-radius: 8px;
          font-size: 1rem;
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
          margin-bottom: 0.5rem;
        }

        .btn {
          display: inline-block;
          margin: 0.5rem 0;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          background: linear-gradient(135deg, #ff6a00, #ee0979);
          color: white !important;
          font-weight: bold;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.3s;
        }
        .btn:hover {
          opacity: 0.85;
        }

        .btn.submit {
          width: 100%;
          margin-top: 0.5rem;
        }

        .review-input {
          width: 100%;
          background: #111;
          border: 1px solid #333;
          border-radius: 6px;
          padding: 0.5rem;
          color: #fff;
          resize: none;
          margin-top: 1rem;
        }

        .reviews {
          margin-top: 1rem;
          max-height: 150px;
          overflow-y: auto;
          padding: 0.5rem;
          border-top: 1px solid #333;
        }

        .reviews h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
          color: #ff6a00;
        }

        .review-item {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          align-items: flex-start;
          color: #fff;
        }

        .review-avatar {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #ff6a00;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: bold;
          color: white;
        }

        .review-item p {
          margin: 0;
          font-size: 0.9rem;
          color: #ddd;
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

export default UserPhotographers;
