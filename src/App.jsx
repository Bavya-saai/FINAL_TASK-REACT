import React, { useState } from "react";
import Navbar from "./FINAL_TASK/NAVBAR/Navbar";
import Hero from "./FINAL_TASK/HEROSECTION/Hero";
import Service from "./FINAL_TASK/Service";
import Footer from "./FINAL_TASK/FOOTER/Footer";
import FavouriteBooks from "./FINAL_TASK/Favourite_books";
import BookmarkBooks from "./FINAL_TASK/BookmarkBooks";
import ErrorPage from "./FINAL_TASK/ErrorPage";
import BookDetails from "./FINAL_TASK/BookDetails";


export default function App() {
  const [favouriteBooks, setFavouriteBooks] = useState([]);
  const [showFavourites, setShowFavourites] = useState(false);
  
  const addToFavourite = (book) => {
    setFavouriteBooks((prev) => {
      if (prev.find((b) => b.id === book.id)) return prev;
      return [...prev, book];
    });
  };
  
  const [bookmarkedBooks, setBookmarkedBooks] = useState([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  
  const addToBookmark = (book) => {
  setBookmarkedBooks((prev) => {
    if (prev.find((b) => b.id === book.id)) return prev;
    return [...prev, book];
  });
};
  const [selectedBook, setSelectedBook] = useState(null);

  const [showError, setShowError] = useState(false);

  const goHome = () => {
  setSelectedBook(null);
  setShowError(false);
  setShowFavourites(false);
  setShowBookmarks(false);

  // scroll after render
  setTimeout(() => {
    const home = document.getElementById("home");
    home?.scrollIntoView({ behavior: "smooth" });
  }, 0);
};

return (
    <div>
      <Navbar
        onHomeClick={goHome}
        onFavClick={() => {
          setSelectedBook(null);
          setShowError(false);
          setShowFavourites(true);
          setShowBookmarks(false);
        }}
        onBookmarkClick={() => {
          setSelectedBook(null);
          setShowError(false);
          setShowBookmarks(true);
          setShowFavourites(false);
        }}
        onServiceClick={() => {
          goHome();
          setTimeout(() => {
            document
              .getElementById("services")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 0);
        }}
        onContactClick={() => {
          goHome();
          setTimeout(() => {
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 0);
        }}
        onUserClick={() => {
          setSelectedBook(null);
          setShowFavourites(false);
          setShowBookmarks(false);
          setShowError(true);
        }}
      />

      {/* ===== PAGE SWITCHING ===== */}
      {selectedBook ? (
        <BookDetails
          book={selectedBook}
          onBack={goHome}
        />
      ) : showError ? (
        <ErrorPage onBack={goHome} />
      ) : showFavourites ? (
        <FavouriteBooks books={favouriteBooks} />
      ) : showBookmarks ? (
        <BookmarkBooks books={bookmarkedBooks} />
      ) : (
        <>
          <Hero
            addToFavourite={addToFavourite}
            addToBookmark={addToBookmark}
            onBookClick={(book) => setSelectedBook(book)}
          />
          <Service />
          <Footer onErrorClick={() => setShowError(true)} />
        </>
      )}
    </div>
  );
}






















