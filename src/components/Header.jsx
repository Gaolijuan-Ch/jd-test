import React from 'react';
import { HomeIcon, SearchIcon, MenuIcon } from './icons.jsx';

const Header = () => (
  <header className="header">
    <div className="header-icon"><HomeIcon /></div>
    <h1 className="header-title">手机馆</h1>
    <div className="header-actions">
      <div className="header-icon"><SearchIcon /></div>
      <div className="header-icon"><MenuIcon /></div>
    </div>
  </header>
);

export default Header;
