import React from 'react';

const Banner = () => (
  <div className="banner section-fadein">
    <div className="banner-text">
      <h2>一加 15T</h2>
      <p>又小又薄又美又全面</p>
      <div className="banner-badge">24期免息 | 以旧换新至高补贴1200元</div>
    </div>
    <div
      className="new-product-img-placeholder"
      style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: '72px', background: 'transparent' }}
    >
      📱
    </div>
    <div className="banner-label">品牌馆</div>
  </div>
);

export default Banner;
