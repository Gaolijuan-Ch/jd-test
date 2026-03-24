import React from 'react';
import { StarIcon } from './icons.jsx';
import img5 from '../assets/图5.png';
import img6 from '../assets/图6.png';
import img7 from '../assets/图7.png';

const NewProducts = () => {
  const bannerImages = [img5, img6, img7];

  return (
    <div className="new-products section-fadein">
      <div className="new-products-header">
        <div className="new-products-title"><StarIcon />新品速递</div>
        <span className="new-products-subtitle">引领全新体验</span>
      </div>
      <div className="new-products-scroll">
        {bannerImages.map((src, index) => (
          <div className="new-product-card" key={index}>
            <img className="new-product-slide-img" src={src} alt={`新品速递${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewProducts;
