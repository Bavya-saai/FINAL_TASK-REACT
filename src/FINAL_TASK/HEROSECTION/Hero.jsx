import React from "react";
import logo from "./bg_book.jpg";
import { FaStar, FaBookmark } from "react-icons/fa";
import "./Hero.css";

const booksData = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
  },
  {
    id: 4,
    title: "Think Like a Monk",
    author: "Jay Shetty",
    cover: "https://covers.openlibrary.org/b/isbn/9781982134488-L.jpg",
  },
  {
    id: 5,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
  },
  {
    id: 6,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    cover: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
  },
  {
    id: 7,
    title: "Start With Why",
    author: "Simon Sinek",
    cover: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
  },
  {
    id: 8,
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    cover: "https://covers.openlibrary.org/b/id/11192184-L.jpg",
  },
  {
    id: 9,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    cover: "https://covers.openlibrary.org/b/id/10581365-L.jpg",
  },
  {
    id: 10,
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    cover: "https://covers.openlibrary.org/b/id/10594763-L.jpg",
  },
  {
    id: 11,
    title: "Can't Hurt Me",
    author: "David Goggins",
    cover: "https://covers.openlibrary.org/b/id/10973519-L.jpg",
  },
  {
    id: 12,
    title: "Mindset",
    author: "Carol S. Dweck",
    cover: "https://covers.openlibrary.org/b/id/10592617-L.jpg",
  },
];


export default function Hero({ addToFavourite, addToBookmark , onBookClick}) {
  return (
    <main id="home">
      <div className="hero">
        {/* Background Image */}
        <div className="logoImg">
          <img src={logo} alt="Books background" />
        </div>

        {/* Main Text Content */}
        <div className="main_content">
          <h1>Books That Change the Way You Think, Live, and Dream</h1>
          <h2>
            Every book holds an aura — of wisdom, growth, and transformation.
            Read Aura helps you discover stories that inspire, heal, and shape a
            better you.
          </h2>
          <h3>
            Each story you read becomes a part of you. Read Aura brings together
            books that quietly, deeply, and beautifully change lives.
          </h3>
        </div>



        {/* Books Section */}
        <div className="books">
          <h1>EXPLORE BOOKS HERE</h1>

          <div className="book-grid">
            {booksData.map((book) => (
              <div className="book" key={book.id} onClick={() => onBookClick(book)}  style={{ cursor: "pointer" }}>
                <img src={book.cover} alt={book.title} />
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <div className="but">
                <button
                  onClick={(e) => {
                  e.stopPropagation();
                  addToFavourite(book);}}>
                  <FaStar /> Favourite
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToBookmark(book);}}>
                  <FaBookmark /> Bookmark
                </button>
                </div>

                
                  {/* <button onClick={() => addToFavourite(book)}>
                    <FaStar /> Favourite
                  </button>

                  <button onClick={() => addToBookmark(book)}>
                    <FaBookmark /> Bookmark
                  </button> */}

                </div>
              
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
































