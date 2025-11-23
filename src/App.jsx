import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Favorites from "./Pages/Favourites";

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <Link to="/" className="brand-link">MovieExplorer</Link>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/favorites" className="nav-link">Favorites</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>

      <footer className="footer">
        <small>Built with ❤️ — sample video plays on click</small>
      </footer>
    </div>
  );
}
