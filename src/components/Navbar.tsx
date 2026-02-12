import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: '1rem', background: 'rgba(0,0,0,0.8)', position: 'fixed', top: 0, width: '100%', zIndex: 1000, display: 'flex', gap: '2rem', justifyContent: 'center', borderBottom: '1px solid #333' }}>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#646cff' : 'white', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>Dashboard</NavLink>
      <NavLink to="/search" style={({ isActive }) => ({ color: isActive ? '#646cff' : 'white', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>Search</NavLink>
      <NavLink to="/favorites" style={({ isActive }) => ({ color: isActive ? '#646cff' : 'white', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>Favorites</NavLink>
      <NavLink to="/comments" style={({ isActive }) => ({ color: isActive ? '#646cff' : 'white', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>Community</NavLink>
    </nav>
  );
};
