import React from 'react';
import { brands } from '../data/products.js';

const BrandGrid = ({ onBrandClick }) => (
  <div className="brand-section section-fadein">
    <div className="brand-section-header">
      <div className="brand-section-title">品牌入口</div>
    </div>
    <div className="brand-grid">
      {brands.map(brand => (
        <div className="brand-item" key={brand.id} onClick={() => onBrandClick(brand.id)}>
          <div className="brand-logo">
            <img src={brand.logo} alt={brand.name} />
          </div>
          <span className="brand-name">{brand.name}</span>
        </div>
      ))}
    </div>
  </div>
);

export default BrandGrid;
