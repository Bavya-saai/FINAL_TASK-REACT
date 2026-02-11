import logo from "../../assets/ReadFulllll-removebg-preview.png";
import React,{useState} from "react";
import {
  FaShoppingCart,
  FaStar,
  FaBookmark,
  FaTimes,
  FaBars,
  FaUserCircle,
} from "react-icons/fa";
import "./Navbar.css";


export default function Navbar({
  onFavClick,
  onHomeClick,
  onBookmarkClick,
  menuOpen, setMenuOpen,
  onUserClick,
  onServiceClick,
  onContactClick,
}) {

  // const [menuOpen, setMenuOpen] = useState(false);
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }setMenuOpen(false);
  };
  return (
    <>
      <header>
        <div className="navbar">
          <div className="logo">
            <img src={logo} alt="Aura" />
            <h1>READ AURA</h1>
          </div>
          <nav className="desktop-nav">
            <a
              href="home"
              onClick={(e) => {
                e.preventDefault();
                onHomeClick();
                // scrollToSection("home");
              }}
            >
              HOME
            </a>

            <a
              href="service"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("services");
              }}
            >
              SERVICES
            </a>

            <a
              href="contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
            >
              CONTACT
            </a>
          </nav>
          <div className="logIn">
            <div className="user" onClick={onUserClick}>
              <FaUserCircle />
            </div>
            <div className="mobilebar" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes/> :<FaBars />}
            </div>
          </div>
        </div>
        <div className="nextNav desktop-nextnav">
        <div className="nextNav">
          <div className="nav-item" onClick={onFavClick}>
            <FaStar className="fb" />
            <a
              href="FavBook"
              onClick={(e) => {
                e.preventDefault();
                onFavClick();
              }}
            >
              Favourite Books
            </a>
          </div>

          <div className="nav-item" onClick={onBookmarkClick}>
            <FaBookmark className="bm" />
            <a
              href="BM"
              onClick={(e) => {
                e.preventDefault();
                onBookmarkClick();
              }}
            >
              Book Mark
            </a>
          </div>

          <div className="nav-item">
            <FaShoppingCart className="od" />
            <a
              href="Or"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              Order
            </a>
          </div>
        </div>
        </div>
        {menuOpen && (
        <div className="mobile-menu">
          <a
            href="home"
            onClick={(e) => {
              e.preventDefault();
              onHomeClick();
              setMenuOpen(false);
            }}
          >
            HOME
          </a>

          <a
            href="service"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services");
            }}
          >
            SERVICES
          </a>

          <a
            href="contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
          >
            CONTACT
          </a>
          <a
            href="FavBook"
            onClick={(e) => {
              e.preventDefault();
              onFavClick();
              setMenuOpen(false);
            }}
          >
            Favourite Books
          </a>

          <a
            href="BM"
            onClick={(e) => {
              e.preventDefault();
              onBookmarkClick();
              setMenuOpen(false);
            }}
          >
            Book Mark
          </a>

          <a href="Or" onClick={(e) => e.preventDefault()}>
            Order
          </a>
        </div>
      )}

      </header>
    </>
  );
}
