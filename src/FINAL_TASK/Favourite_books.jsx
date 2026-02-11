import React from "react";
import "./Favourite_books.css";

export default function FavouriteBooks({ books=[] }) {
  return (
    <div className="favourites">
      <h1>Your Favourite Books ❤️</h1>

      {books.length === 0 ? (
        <p>NO FAVOURITE BOOKS ADDDED YET</p>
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
