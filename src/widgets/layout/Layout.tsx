import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";

export default function Layout() {
  return (
    <>
      <header className="amazon-header">
        <div className="header-top">
          <Link to="/" className="logo">
            <span className="logo-text">Commerce-241</span>
            <span className="logo-smile"></span>
          </Link>

          <div className="search">
            <select className="search-select" aria-label="Category">
              <option value="all">All</option>
              <option value="tech">Tech</option>
              <option value="books">Books</option>
            </select>
            <input type="text" placeholder="Search Commerce-241..." />
            <button type="button" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
          </div>

          <nav className="header-nav">
            <Link className="nav-item" to="/">
              <span className="nav-small">Main page</span>
              <span className="nav-bold">Home</span>
            </Link>
            <Link className="nav-item" to="/about">
              <span className="nav-small">Info</span>
              <span className="nav-bold">About</span>
            </Link>
            <Link className="nav-item" to="/contact">
              <span className="nav-small">Support</span>
              <span className="nav-bold">Contact</span>
            </Link>
          </nav>
        </div>

        <div className="header-subnav">
          <Link to="/" className="subnav-link subnav-all">All</Link>
          <Link to="/" className="subnav-link">Home</Link>
          <Link to="/about" className="subnav-link">About</Link>
          <Link to="/contact" className="subnav-link">Contact</Link>
          <span className="subnav-promo">Cyber Monday Deals</span>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

     <footer>
        <div
          className="footer-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <Link to="/contact">Customer Service</Link>
            <Link to="/about">About Commerce-241</Link>
            <Link to="/">Conditions of Use</Link>
            <Link to="/">Privacy Notice</Link>
            <Link to="/">Consumer Health Data Privacy Disclosure</Link>
            <Link to="/" className="privacy-choice">
              Your Ads Privacy Choices
              <span className="privacy-badge">✓×</span>
            </Link>
          </div>

          <div className="footer-copy">
            Розробка комерційних додатків, &copy; ITSTEP, KNP-241, 2026
          </div>
        </div>
      </footer>
    </>
  );
}