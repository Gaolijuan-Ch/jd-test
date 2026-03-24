import React from 'react';
import { StarIcon, ClockIcon } from './icons.jsx';
import { newProducts } from '../data/products.js';

const NewProducts = () => (
  <div className="new-products section-fadein">
    <div className="new-products-header">
      <div className="new-products-title"><StarIcon />新品速递</div>
      <span className="new-products-subtitle">引领全新体验</span>
    </div>
    <div className="new-products-scroll">
      {/* 主推卡片 */}
      <div className="new-product-card">
        <div className="new-product-main">
          <div className="new-product-main-info">
            <div className="new-product-badge">NEW 重磅新品</div>
            <div className="new-product-main-name">一加 15T</div>
            <div className="new-product-main-price">¥<span>5199</span></div>
            <button className="buy-btn">立即抢购 ›</button>
          </div>
          <div
            className="new-product-img-placeholder"
            style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: '56px', background: 'transparent' }}
          >📱</div>
          <div style={{ position: 'absolute', bottom: 10, right: 10, fontSize: '11px', color: 'rgba(255,255,255,0.8)', background: 'rgba(0,0,0,0.2)', borderRadius: 6, padding: '2px 8px' }}>
            24 期 免息
          </div>
        </div>
      </div>
      {/* 预约卡片 */}
      {newProducts.slice(1).map(p => (
        <div className="upcoming-card" key={p.id}>
          <div className="upcoming-img-wrap">📱</div>
          <div className="upcoming-info">
            <div className="upcoming-date"><ClockIcon /> {p.date}</div>
            <div className="upcoming-name">{p.name}</div>
            <button className="upcoming-reserve-btn">预约</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default NewProducts;
