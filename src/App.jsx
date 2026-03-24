import React, { useState } from 'react';
import './index.css';
import Header        from './components/Header.jsx';
import SearchBar     from './components/SearchBar.jsx';
import Banner        from './components/Banner.jsx';
import HotTopics     from './components/HotTopics.jsx';
import BrandGrid     from './components/BrandGrid.jsx';
import NewProducts   from './components/NewProducts.jsx';
import SuperDiscount from './components/SuperDiscount.jsx';

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleBrandClick = (brandId) => {
    setTimeout(() => {
      document.getElementById('super-discount-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div>
      <Header />
      <SearchBar value={searchKeyword} onChange={setSearchKeyword} />
      <Banner />
      <HotTopics />
      <BrandGrid onBrandClick={handleBrandClick} />
      <NewProducts />
      <div id="super-discount-section">
        <SuperDiscount />
      </div>
      <div style={{ height: 40 }} />
    </div>
  );
}
