import React from "react";
import './BookmarkBooks.css'
export default function BookmarkBooks({ books = [] }) {
  return (
    <div className="bookmark">
      <h1>BOOKMARK 🔖</h1>

      {books.length === 0 ? (
        <p>NO BOOK YOU CURRENTLY READING</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div className="book" key={book.id}>
              <img src={book.cover} alt={book.title} />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
