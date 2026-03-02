import React from 'react';
import { MapPin, Heart, User, Moon, Sun } from 'lucide-react';

const Navbar = ({ location, setLocation, isFavView, setIsFavView, favoritesCount, darkMode, setDarkMode, isLoggedIn, handleAuth, setDiet }) => {
  return (
    <nav className="nav-bar">
      <div className="logo-section">
        <div className="logo" onClick={() => { setIsFavView(false); setDiet(''); }}>ChefyZom</div>
        <div className="location-picker" onClick={() => setLocation(prompt("Location:", location) || location)}>
          <MapPin size={18} color="#fc8019"/> 
          <span className="location-text">{location}</span>
        </div>
      </div>

      <div className="nav-links">
        <div className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={20} color="#ffcc00" /> : <Moon size={20} />}
        </div>
        <span className={`nav-item ${isFavView ? 'active-nav' : ''}`} onClick={() => setIsFavView(true)}>
          <Heart size={18} fill={favoritesCount > 0 ? "red" : "none"} color={isFavView ? "red" : "currentColor"}/> 
          Favorites ({favoritesCount})
        </span>
        <span className="nav-item" onClick={handleAuth}>
          <User size={18}/> {isLoggedIn ? "Profile" : "Sign In"}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;