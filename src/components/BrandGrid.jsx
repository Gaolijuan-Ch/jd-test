import React from 'react';
import { brands } from '../data/products.js';

const BrandLogoMap = {
  apple:   () => <div className="brand-logo-placeholder" style={{ fontSize: '9px' }}>🍎<br />Apple</div>,
  xiaomi:  () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '16px', fontWeight: '900', color: '#f5a623', fontFamily: 'serif' }}>mi</div>,
  vivo:    () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '11px', fontWeight: '700', color: '#3a5aff' }}>vivo</div>,
  iqoo:    () => <div className="brand-logo-placeholder" style={{ background: '#1a1a2e', fontSize: '10px', fontWeight: '700', color: 'white' }}>iQOO</div>,
  samsung: () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '8px', fontWeight: '700', color: '#1428a0' }}>SAMSUNG</div>,
  huawei:  () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '9px', fontWeight: '700', color: '#cf0a2c' }}>HUAWEI</div>,
  honor:   () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '9px', fontWeight: '700', color: '#333' }}>HONOR</div>,
  oppo:    () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '12px', fontWeight: '700', color: '#1d3557' }}>OPPO</div>,
  oneplus: () => <div className="brand-logo-placeholder" style={{ background: '#f22f31', fontSize: '9px', fontWeight: '700', color: 'white' }}>1+<br />OnePlus</div>,
  realme:  () => <div className="brand-logo-placeholder" style={{ background: '#f5f5f5', fontSize: '9px', fontWeight: '700', color: '#f5a623' }}>realme</div>,
};

const BrandGrid = ({ onBrandClick }) => (
  <div className="brand-section section-fadein">
    <div className="brand-section-header">
      <div className="brand-section-title">品牌入口</div>
    </div>
    <div className="brand-grid">
      {brands.map(brand => {
        const LogoComp = BrandLogoMap[brand.id] || (() => <div className="brand-logo-placeholder">{brand.name}</div>);
        return (
          <div className="brand-item" key={brand.id} onClick={() => onBrandClick(brand.id)}>
            <LogoComp />
            <span className="brand-name">{brand.name}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export default BrandGrid;
