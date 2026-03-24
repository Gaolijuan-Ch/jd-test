import React from 'react';
import { SearchIcon } from './icons.jsx';

const SearchBar = ({ value, onChange }) => (
  <div className="search-bar">
    <div className="search-inner">
      <SearchIcon />
      <input value={value} onChange={e => onChange(e.target.value)} placeholder="手机国补" />
      <button className="search-btn">搜索</button>
    </div>
  </div>
);

export default SearchBar;
