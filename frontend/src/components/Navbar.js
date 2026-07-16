import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          NETFLIX
        </Link>
        {user && (
          <div className="navbar-links">
            <Link to="/" className="navbar-link active">Home</Link>
            <Link to="/" className="navbar-link">TV Shows</Link>
            <Link to="/" className="navbar-link">Movies</Link>
            <Link to="/" className="navbar-link">New & Popular</Link>
            <Link to="/" className="navbar-link">My List</Link>
          </div>
        )}
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <form className="navbar-search" onSubmit={handleSearch}>
              <button type="button" className="search-icon-btn" onClick={() => document.querySelector('.search-input').focus()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <input
                type="text"
                className="search-input"
                placeholder="Titles, people, genres"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
            <div className="navbar-profile" onClick={() => setMenuOpen(!menuOpen)}>
              <div className="profile-avatar">
                {user.username ? user.username[0].toUpperCase() : 'U'}
              </div>
              <svg className={`profile-arrow ${menuOpen ? 'open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="white">
                <path d="M7 10l5 5 5-5z" />
              </svg>
              {menuOpen && (
                <div className="profile-dropdown">
                  <Link to="/profile" className="dropdown-item">Manage Profiles</Link>
                  <Link to="/profile" className="dropdown-item">Account</Link>
                  <Link to="/profile" className="dropdown-item">Help Center</Link>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={handleLogout}>Sign out of Netflix</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <Link to="/login" className="navbar-signin">Sign In</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;