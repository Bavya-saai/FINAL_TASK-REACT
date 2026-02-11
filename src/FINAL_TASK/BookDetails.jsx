
import React from "react";
import './BookDetails.css'
export default function BookDetails({ book, onBack }) {
  return (
    <div className="det">
    <div className="details">
       <div className="bd">
        <img src={book.cover} alt={book.title}/>
          <div className="IBD">
          <h1>{book.title}</h1>
          <h3>by {book.author}</h3>

          <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
            This book explores powerful ideas that help readers transform
            their thinking, habits, and mindset. It is known for its deep
            insights, practical wisdom, and life-changing perspectives.
          </p>

          <p>
            Reading <b>{book.title}</b> helps develop clarity, discipline,
            and purpose, making it one of the most influential books in its
            category.
          </p>
        </div>
      </div>
      <button onClick={onBack}>Back</button>
    </div>
    </div>
  );
}
