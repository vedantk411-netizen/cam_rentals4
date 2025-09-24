import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import styled from "styled-components";

const PhotographerProfile = () => {
  const { id } = useParams();
  const [photographer, setPhotographer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");

  useEffect(() => {
    // Fetch photographer details
    axios
      .get(`http://localhost:5000/api/photographers/${id}`)
      .then((res) => {
        // Some APIs return {data: {...}} others return just object
        setPhotographer(res.data);
      })
      .catch((err) => console.error(err));

    // Fetch reviews
    axios
      .get(`http://localhost:5000/api/photographers/${id}/reviews`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const submitReview = async () => {
    if (!newReview) return alert("Write something!");
    try {
      const res = await axios.post(
        `http://localhost:5000/api/photographers/${id}/reviews`,
        { userName: "Anonymous", comment: newReview, rating: 0 }
      );
      setReviews([...reviews, res.data]);
      setNewReview("");
    } catch (err) {
      console.error(err);
      alert("Failed to submit review");
    }
  };

  if (!photographer) return <Wrapper><p>Loading...</p></Wrapper>;

  return (
    <Wrapper>
      <div className="container">
        <Link to="/" className="back-btn">← Back</Link>
        <h1>{photographer.name}</h1>
        <p><strong>Specialization:</strong> {photographer.specialization}</p>
        <p><strong>Phone:</strong> {photographer.phone}</p>
        <p><strong>Email:</strong> {photographer.email}</p>
        {photographer.portfolioUrl && (
          <a href={photographer.portfolioUrl} target="_blank" rel="noreferrer" className="btn">
            View Portfolio
          </a>
        )}

        <hr />
        <h2>Reviews</h2>

        <textarea
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
          placeholder="Write your review..."
          className="review-input"
        />
        <button onClick={submitReview} className="btn">Submit Review</button>

        {reviews.length > 0 ? (
          <ul className="review-list">
            {reviews.map((r) => (
              <li key={r._id} className="review-item">
                <span className="review-avatar">{r.userName.charAt(0)}</span>
                <div>
                  <strong>{r.userName}</strong>
                  <p>{r.comment}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  background: #0d0d0d;
  min-height: 100vh;
  padding: 2rem;
  color: white;

  .back-btn {
    display: inline-block;
    margin-bottom: 1rem;
    color: #ff6a00;
    text-decoration: none;
  }
  .btn {
    display: inline-block;
    margin-top: 10px;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    background: linear-gradient(135deg, #ff6a00, #ee0979);
    color: white;
    border: none;
    cursor: pointer;
    text-decoration: none;
  }
  .review-input {
    display: block;
    margin: 1rem 0;
    width: 100%;
    padding: 0.5rem;
    border-radius: 6px;
    background: #111;
    border: 1px solid #333;
    color: white;
  }
  .review-list {
    margin-top: 1rem;
    list-style: none;
    padding: 0;
  }
  .review-item {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
    background: #1b233d;
    padding: 0.5rem;
    border-radius: 6px;
  }
  .review-avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #ff6a00;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export default PhotographerProfile;
