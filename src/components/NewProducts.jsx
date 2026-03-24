import React, { useRef, useState } from 'react';
import { StarIcon } from './icons.jsx';
import img5 from '../assets/图5.png';
import img6 from '../assets/图6.png';
import img7 from '../assets/图7.png';

const NewProducts = () => {
  const bannerImages = [img5, img6, img7];
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);
  const scrollRef = useRef(null);

  

  // 手动滑动监听
  const handleManualScroll = (e) => {
    const container = e.target;
    const cardWidth = container.firstElementChild?.offsetWidth || 0;
    if (cardWidth === 0) return;

    const scrollLeft = container.scrollLeft;
    const newIndex = Math.round(scrollLeft / cardWidth);

    if (newIndex !== currentIndex) {
      clearInterval(timerRef.current); // 滑动时暂停自动轮播
      setCurrentIndex(newIndex);

      // 停止滑动1.5秒后恢复自动轮播
      setTimeout(() => {
        timerRef.current = setInterval(() => {
          setCurrentIndex(prev => (prev === bannerImages.length - 1 ? 0 : prev + 1));
        }, 3500);
      }, 1000);
    }
  };

  return (
    <div className="new-products section-fadein">
      <div className="new-products-header">
        <div className="new-products-title"><StarIcon />新品速递</div>
        <span className="new-products-subtitle">引领全新体验</span>
      </div>

      {/* 轮播滚动容器 - 支持手动滑动 + 宽图 */}
      <div
        className="new-products-scroll"
        ref={scrollRef}
        onScroll={handleManualScroll}
        style={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
          gap: '12px',
          padding: '10px 0',
        }}
      >
        {bannerImages.map((src, index) => (
          <div
            className="new-product-card"
            key={index}
            style={{
              flex: '0 0 92%', // 图片宽度：占容器92%，非常宽
              scrollSnapAlign: 'center',
              borderRadius: '12px',
              overflow: 'hidden',
            }}
          >
            <img
              className="new-product-slide-img"
              src={src}
              alt={`新品速递${index + 1}`}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewProducts