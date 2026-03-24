import React, { useState, useMemo } from 'react';
import './index.css';
import { brands, brandFilters, subsidyTabs, products, hotTopics, newProducts } from './data/products';

// ============ ICONS ============
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
  </svg>
);

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
  </svg>
);

const FireIcon = () => (
  <svg viewBox="0 0 24 24" fill="#e4393c" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="#999" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="#f5a623" width="16" height="16">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

// Brand logo components (text-based fallbacks)
const BrandLogoMap = {
  apple: () => <div className="brand-logo-placeholder" style={{fontSize:'9px'}}>🍎<br/>Apple</div>,
  xiaomi: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'16px', fontWeight:'900', color:'#f5a623', fontFamily:'serif'}}>mi</div>,
  vivo: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'11px', fontWeight:'700', color:'#3a5aff'}}>vivo</div>,
  iqoo: () => <div className="brand-logo-placeholder" style={{background:'#1a1a2e', fontSize:'10px', fontWeight:'700', color:'white'}}>iQOO</div>,
  samsung: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'8px', fontWeight:'700', color:'#1428a0'}}>SAMSUNG</div>,
  huawei: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'9px', fontWeight:'700', color:'#cf0a2c'}}>HUAWEI</div>,
  honor: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'9px', fontWeight:'700', color:'#333'}}>HONOR</div>,
  oppo: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'12px', fontWeight:'700', color:'#1d3557'}}>OPPO</div>,
  oneplus: () => <div className="brand-logo-placeholder" style={{background:'#f22f31', fontSize:'9px', fontWeight:'700', color:'white'}}>1+<br/>OnePlus</div>,
  realme: () => <div className="brand-logo-placeholder" style={{background:'#f5f5f5', fontSize:'9px', fontWeight:'700', color:'#f5a623'}}>realme</div>,
};

// Product emoji placeholders
const brandEmojis = {
  apple: '📱', xiaomi: '📲', vivo: '📲', iqoo: '📲', samsung: '📱',
  huawei: '📱', honor: '📱', oppo: '📱', oneplus: '📱', realme: '📱', lenovo: '📱',
};

// ============ HEADER ============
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

// ============ SEARCH BAR ============
const SearchBar = ({ value, onChange }) => (
  <div className="search-bar">
    <div className="search-inner">
      <SearchIcon />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="手机国补"
      />
      <button className="search-btn">搜索</button>
    </div>
  </div>
);

// ============ BANNER ============
const Banner = () => (
  <div className="banner section-fadein">
    <div className="banner-text">
      <h2>一加 15T</h2>
      <p>又小又薄又美又全面</p>
      <div className="banner-badge">24期免息 | 以旧换新至高补贴1200元</div>
    </div>
    <div className="new-product-img-placeholder" style={{position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', fontSize:'72px', background:'transparent'}}>
      📱
    </div>
    <div className="banner-label">品牌馆</div>
  </div>
);

// ============ HOT TOPICS ============
const HotTopics = () => (
  <div className="hot-topics section-fadein">
    <div className="section-header">
      <div className="section-title">
        <FireIcon />
        今日热点
      </div>
      <div className="section-action">
        <span style={{color:'#f5a623'}}>🪙</span>
        每日抽京豆 ▶
      </div>
    </div>
    <div className="topic-grid">
      {hotTopics.slice(0, 4).map(topic => (
        <div className="topic-item" key={topic.id}>
          <span className={`topic-rank rank-${topic.rank}`}>{topic.rank}</span>
          <span className="topic-title">{topic.title}</span>
          {topic.tag && (
            <span className="topic-tag" style={{ background: topic.tagColor }}>{topic.tag}</span>
          )}
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
      <div className="topic-item">
        <span className="topic-rank rank-5">5</span>
        <span className="topic-title">{hotTopics[4]?.title}</span>
        {hotTopics[4]?.tag && (
          <span className="topic-tag" style={{ background: hotTopics[4].tagColor }}>{hotTopics[4].tag}</span>
        )}
      </div>
      <div className="more-topics">
        <span>···</span> 更多热点 ▾
      </div>
    </div>
  </div>
);

// ============ BRAND GRID ============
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

// ============ NEW PRODUCTS ============
const NewProducts = () => (
  <div className="new-products section-fadein">
    <div className="new-products-header">
      <div className="new-products-title">
        <StarIcon />
        新品速递
      </div>
      <span className="new-products-subtitle">引领全新体验</span>
    </div>
    <div className="new-products-scroll">
      {/* Main featured card */}
      <div className="new-product-card">
        <div className="new-product-main">
          <div className="new-product-main-info">
            <div className="new-product-badge">NEW 重磅新品</div>
            <div className="new-product-main-name">一加 15T</div>
            <div className="new-product-main-price">
              ¥<span>5199</span>
            </div>
            <button className="buy-btn">立即抢购 ›</button>
          </div>
          <div className="new-product-img-placeholder" style={{position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', fontSize:'56px', background:'transparent'}}>
            📱
          </div>
          <div style={{position:'absolute', bottom:10, right:10, fontSize:'11px', color:'rgba(255,255,255,0.8)', background:'rgba(0,0,0,0.2)', borderRadius:6, padding:'2px 8px'}}>
            24 期 免息
          </div>
        </div>
      </div>

      {/* Upcoming cards */}
      {newProducts.slice(1).map(p => (
        <div className="upcoming-card" key={p.id}>
          <div className="upcoming-img-wrap">📱</div>
          <div className="upcoming-info">
            <div className="upcoming-date">
              <ClockIcon /> {p.date}
            </div>
            <div className="upcoming-name">{p.name}<br />{p.subtitle === '预约享优惠' ? '' : ''}</div>
            <button className="upcoming-reserve-btn">预约</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ============ Tab + Brand linkage configuration ============

// Brand sidebar list per tab combination key
const TAB_BRAND_MAP = {
  // Single tabs
  'national':           ['Apple','华为','iQOO','一加','OPPO','努比亚','荣耀','小米','联想moto','vivo','其他'],
  'jd':                 ['Apple','华为','iQOO','一加','OPPO','努比亚','荣耀','小米','vivo','其他'],
  'tradein':            ['华为','iQOO','红魔','OPPO','魅族','努比亚','荣耀','联想moto','vivo','其他'],
  'billion':            ['华为','iQOO','一加','OPPO','魅族','努比亚','三星','荣耀','小米','其他'],
  // Combined tabs (sorted keys joined by +)
  'jd+national':        ['vivo','华为','荣耀','努比亚','小米','一加','OPPO','魅族','联想moto','其他'],
  'national+tradein':   ['vivo','华为','荣耀','努比亚','小米','一加','OPPO','其他'],
  // Default (no tab selected)
  'all':                ['Apple','vivo','华为','荣耀','努比亚','小米','一加','三星','OPPO','魅族','其他'],
};

// Display label for the national-tag
const TAB_LABEL_MAP = {
  national: '国家补贴',
  jd: '京补合约',
  tradein: '以旧换新',
  billion: '百亿补贴',
};

// Products per tab combination + brand (brand here = display name string)
const PRODUCTS_DB = {
  // national - Apple
  'national|Apple': [
    { id: 'n_a1', name: '（A3288）256GB 黑色 支持移动联通电信5G', price: 5999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
    { id: 'n_a2', name: '256GB 白色 支持移动联通电信5G iPhone 17', price: 5999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
    { id: 'n_a3', name: '（A3635）256GB 黑色 iPhone 17e', price: 4499, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|vivo': [
    { id: 'n_v1', name: 'iQOO Z10x 8+128 电竞手机', price: 299, tags: ['国家补贴'], isOfficial: true, emoji: '📲' },
    { id: 'n_v2', name: 'vivo X200 Ultra 512GB 白月光 蔡司超级长焦', price: 6999, tags: ['国家补贴'], isOfficial: true, emoji: '📲' },
  ],
  'national|华为': [
    { id: 'n_h1', name: 'Mate 70 Pro+ 512GB 砚黑 支持移动联通电信5G', price: 8999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
    { id: 'n_h2', name: 'nova 13 Pro 256GB 苍穹黑', price: 3499, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|荣耀': [
    { id: 'n_ho1', name: 'Magic7 Pro 卫星通信版 2亿像素超高清潜望', price: 4699, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
    { id: 'n_ho2', name: 'X70 256GB 星际蓝 5G手机', price: 1699, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|小米': [
    { id: 'n_x1', name: '小米 17 Pro 徕卡光影大师 第五代骁龙8至尊版 黑', price: 4999, tags: ['国家补贴'], isOfficial: true, emoji: '📲' },
    { id: 'n_x2', name: '小米15 Ultra 512GB 钛金属', price: 6499, tags: ['国家补贴'], isOfficial: true, emoji: '📲' },
  ],
  'national|iQOO': [
    { id: 'n_iq1', name: 'iQOO 13 Pro 512GB 传奇版 骁龙8至尊版', price: 5499, tags: ['国家补贴'], isOfficial: true, emoji: '📲' },
  ],
  'national|一加': [
    { id: 'n_op1', name: '一加 15T 青野绿 骁龙8至尊版 5G手机', price: 5199, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|OPPO': [
    { id: 'n_o1', name: '酷派（Coolpad）锋尚60 pro 全新高清八核128G', price: 599, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
    { id: 'n_o2', name: 'Find X8 Pro 256GB 星云紫 超光影三主摄', price: 5999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|努比亚': [
    { id: 'n_nb1', name: '努比亚 Z70S Ultra 1TB 焦糖日落', price: 5999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|联想moto': [
    { id: 'n_lm1', name: '摩托罗拉 edge50s 12GB+512GB 暗夜黑 5G AI手机', price: 2999, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  'national|其他': [
    { id: 'n_qt1', name: '魅紫 X17ProMax 全新上市智能手机超薄大屏旗舰', price: 599, tags: ['国家补贴'], isOfficial: true, emoji: '📱' },
  ],
  // jd tab
  'jd|vivo': [
    { id: 'j_v1', name: 'vivo S30 12+512 薄荷青 多彩轻薄直屏 超级潜望', price: 2799, tags: ['京补合约'], isOfficial: true, emoji: '📲' },
  ],
  'jd|OPPO': [
    { id: 'j_o1', name: 'OPPO A6c 6GB+128GB 幽兰紫', price: 899, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|荣耀': [
    { id: 'j_ho1', name: 'GT 荣耀幻影引擎 第三代骁龙8 荣耀AI绿洲护眼屏', price: 1999, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|小米': [
    { id: 'j_x1', name: '小米15 徕卡光学 Summilux高速镜头 骁龙8至尊', price: 3729, tags: ['京补合约'], isOfficial: true, emoji: '📲' },
  ],
  'jd|Apple': [
    { id: 'j_a1', name: 'iPhone 17 256GB 黑色 合约版', price: 5499, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|华为': [
    { id: 'j_h1', name: 'Pura 80 Pro 合约版 512GB 砚黑', price: 6999, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|iQOO': [
    { id: 'j_iq1', name: 'iQOO 13 256GB 骁龙8至尊版 合约版', price: 4299, tags: ['京补合约'], isOfficial: true, emoji: '📲' },
  ],
  'jd|一加': [
    { id: 'j_op1', name: '一加 15T 合约版 青野绿', price: 4699, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|努比亚': [
    { id: 'j_nb1', name: '努比亚 Z70S 合约版', price: 4999, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd|其他': [
    { id: 'j_qt1', name: '魅族 21 Pro 合约版 16GB+512GB', price: 3999, tags: ['京补合约'], isOfficial: true, emoji: '📱' },
  ],
  // tradein tab
  'tradein|vivo': [
    { id: 't_v1', name: 'iQOO Z10x 8+128 电竞手机', price: 299, tags: ['以旧换新'], isOfficial: false, emoji: '📲' },
  ],
  'tradein|华为': [
    { id: 't_h1', name: 'Pura 80 12GB+512GB', price: 3799, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 't_h2', name: 'Pura 80 Pro 12GB+256GB', price: 4069, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 't_h3', name: 'Mate 80 12GB+256GB 曜石黑', price: 3879, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|荣耀': [
    { id: 't_ho1', name: 'Magic7 Pro 256GB 以旧换新优惠', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|iQOO': [
    { id: 't_iq1', name: 'iQOO 13 Pro 以旧换新版', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📲' },
  ],
  'tradein|红魔': [
    { id: 't_hm1', name: '红魔 10 Air 12GB+256GB 极客版', price: 2999, tags: ['以旧换新'], isOfficial: true, emoji: '🎮' },
  ],
  'tradein|OPPO': [
    { id: 't_o1', name: 'Find X8 Pro 以旧换新版 256GB', price: 5499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|魅族': [
    { id: 't_mz1', name: '魅族 21 Pro 16GB+512GB 以旧换新', price: 3699, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|努比亚': [
    { id: 't_nb1', name: '努比亚 Z70 Ultra 以旧换新', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|联想moto': [
    { id: 't_lm1', name: '摩托罗拉 edge50 Pro 以旧换新', price: 2499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|其他': [
    { id: 't_qt1', name: '三星 Galaxy S25 以旧换新 256GB', price: 5499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  // billion tab
  'billion|vivo': [
    { id: 'b_v1', name: '守护宝 K210 青蓝色 4G全网通 老年人手机带定', price: 136, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|华为': [
    { id: 'b_h1', name: '多亲（QIN）Qin3ultra 6G+128G 防沉迷学生手机', price: 988, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|荣耀': [
    { id: 'b_ho1', name: '飞利浦（PHILIPS）E588L 全网通4G老年机', price: 159, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|iQOO': [
    { id: 'b_iq1', name: '纽曼 V8 翻盖老年手机 超长待机4G老年机 2.8英', price: 139, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|小米': [
    { id: 'b_x1', name: '小米15 Ultra 百亿补贴版 512GB', price: 5999, tags: ['百亿补贴'], isOfficial: true, emoji: '📲' },
  ],
  'billion|一加': [
    { id: 'b_op1', name: '一加 15T 百亿补贴 青野绿', price: 4899, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|OPPO': [
    { id: 'b_o1', name: 'Find X8 Ultra 百亿补贴版 512GB', price: 6499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|魅族': [
    { id: 'b_mz1', name: '魅族 21 Pro 百亿补贴 16+512GB', price: 3499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|努比亚': [
    { id: 'b_nb1', name: '努比亚 Z70S Ultra 百亿补贴', price: 5499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|三星': [
    { id: 'b_ss1', name: '三星 Galaxy S25 Ultra 12GB+256GB 钛金属黑', price: 8999, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  'billion|其他': [
    { id: 'b_qt1', name: 'TCL 50 Ultra HD 6G+128G 拂晓蓝', price: 699, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' },
  ],
  // national+jd
  'jd+national|vivo': [
    { id: 'nj_v1', name: 'vivo S30 12+512 薄荷青 国补+京补合约', price: 2799, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📲' },
  ],
  'jd+national|华为': [
    { id: 'nj_h1', name: '华为（HUAWEI）Pocket 2 优享版 12GB+512GB 大溪', price: 3849, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📱' },
    { id: 'nj_h2', name: '华为畅享80 256GB 曜金黑 6620mAh电池超能续', price: 1279, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
    { id: 'nj_h3', name: '华为（HUAWEI）Pura70 Pro 12GB+512GB 雪域白', price: 4149, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📱' },
  ],
  'jd+national|荣耀': [
    { id: 'nj_ho1', name: '荣耀 Magic7 Pro 合约+国补版', price: 4499, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|小米': [
    { id: 'nj_x1', name: '小米（MI）小米17 Ultra 徕卡全方位徕卡相机', price: 7999, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📲' },
  ],
  'jd+national|一加': [
    { id: 'nj_op1', name: '一加 15T 国补+合约版', price: 4599, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|OPPO': [
    { id: 'nj_o1', name: 'OPPO Find X8 国补+合约版', price: 5299, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|魅族': [
    { id: 'nj_mz1', name: '魅族 21 Pro 国补+合约版', price: 3499, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|努比亚': [
    { id: 'nj_nb1', name: '努比亚 Z70S Ultra 国补+合约', price: 5299, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|联想moto': [
    { id: 'nj_lm1', name: '摩托罗拉 edge50s 国补+合约版', price: 2799, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  'jd+national|其他': [
    { id: 'nj_qt1', name: 'TCL 国补+合约版 6G+128G', price: 599, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
  ],
  // national+tradein
  'national+tradein|vivo': [
    { id: 'nt_v1', name: 'iQOO Z10x 8+128 以旧换新+国补', price: 199, tags: ['国家补贴','以旧换新'], isOfficial: false, emoji: '📲' },
  ],
  'national+tradein|华为': [
    { id: 'nt_h1', name: 'Pura 80 12GB+512GB 国补+以旧换新', price: 3599, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 'nt_h2', name: 'Mate 80 12GB+256GB 国补+以旧换新', price: 3679, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|荣耀': [
    { id: 'nt_ho1', name: '荣耀 Magic7 Pro 国补+以旧换新', price: 4799, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|小米': [
    { id: 'nt_x1', name: '小米15 Ultra 国补+以旧换新', price: 5999, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📲' },
  ],
  'national+tradein|一加': [
    { id: 'nt_op1', name: '一加 15T 国补+以旧换新 至高优惠1200元', price: 3999, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|OPPO': [
    { id: 'nt_o1', name: 'OPPO Find X8 Pro 国补+以旧换新', price: 5199, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|努比亚': [
    { id: 'nt_nb1', name: '努比亚 Z70Ultra 国补+以旧换新', price: 4799, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|其他': [
    { id: 'nt_qt1', name: '三星 Galaxy S25 国补+以旧换新', price: 5299, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
};

// Compute a canonical key from a Set of selected tab IDs
function getComboKey(selectedTabs) {
  if (selectedTabs.size === 0) return 'all';
  return [...selectedTabs].sort().join('+');
}

// ============ SUPER DISCOUNT (main filtering feature) ============
const SuperDiscount = ({ initialBrand }) => {
  // Multi-select tabs: Set of active tab IDs. Empty = show all
  const [selectedTabs, setSelectedTabs] = useState(new Set(['national']));
  const [activeBrand, setActiveBrand] = useState(null); // null = show first brand in list

  // Derived: current combo key
  const comboKey = getComboKey(selectedTabs);

  // Brands to show in sidebar for current combo
  const currentBrands = TAB_BRAND_MAP[comboKey] || TAB_BRAND_MAP['all'];

  // Active brand: reset to first when brands change
  const effectiveBrand = currentBrands.includes(activeBrand) ? activeBrand : currentBrands[0];

  // Products to show for current combo + brand
  const productKey = `${comboKey}|${effectiveBrand}`;
  const filteredProducts = PRODUCTS_DB[productKey] || [];

  // National-tag label
  const tagLabel = useMemo(() => {
    if (selectedTabs.size === 0) return '全部';
    return [...selectedTabs].sort().map(t => TAB_LABEL_MAP[t]).join('+');
  }, [selectedTabs]);

  const handleTabToggle = (tabId) => {
    setSelectedTabs(prev => {
      const next = new Set(prev);
      if (next.has(tabId)) {
        next.delete(tabId);
      } else {
        next.add(tabId);
      }
      return next;
    });
    setActiveBrand(null); // reset brand when tab changes
  };

  const handleBrandClick = (brandName) => {
    setActiveBrand(brandName);
  };

  // Tab style helper
  const getTabClassName = (tabId) => {
    const isActive = selectedTabs.has(tabId);
    let cls = 'subsidy-tab';
    if (isActive) {
      cls += tabId === 'national' ? ' active-green' : ' active-red';
    } else {
      cls += ' inactive';
    }
    return cls;
  };

  return (
    <div className="super-discount section-fadein">
      <div className="discount-header">
        <div className="discount-title-row">
          <div className="discount-title">
            <h3>补贴专区</h3>
          </div>
          <div className="national-tag">
            * <span style={{ color: selectedTabs.has('national') ? '#00a650' : '#e4393c' }}>{tagLabel}</span>
          </div>
        </div>

        {/* Subsidy filter tabs */}
        <div className="subsidy-tabs">
          {/* 国家补贴 */}
          <button
            className={getTabClassName('national')}
            onClick={() => handleTabToggle('national')}
          >
            国家补贴
          </button>
          {/* 京补合约 */}
          <button
            className={getTabClassName('jd')}
            onClick={() => handleTabToggle('jd')}
          >
            京补合约
          </button>
          {/* 以旧换新 - only this one has 可叠加国补 badge */}
          <div style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
            <span className="stackable-badge">可叠加国补</span>
            <button
              className={getTabClassName('tradein')}
              onClick={() => handleTabToggle('tradein')}
            >
              以旧换新
            </button>
          </div>
          {/* 百亿补贴 */}
          <button
            className={getTabClassName('billion')}
            onClick={() => handleTabToggle('billion')}
          >
            百亿补贴
          </button>
        </div>
      </div>

      <div className="discount-body">
        {/* Left brand sidebar */}
        <div className="brand-sidebar">
          {currentBrands.map(brandName => (
            <div
              key={brandName}
              className={`sidebar-brand-item${effectiveBrand === brandName ? ' active' : ''}`}
              onClick={() => handleBrandClick(brandName)}
            >
              {brandName}
            </div>
          ))}
        </div>

        {/* Right product list */}
        <div className="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, idx) => (
              <div className="product-card" key={product.id} style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className="product-img-wrap">
                  <span className="product-img-placeholder">{product.emoji || '📱'}</span>
                </div>
                <div className="product-info">
                  <div className="product-name">
                    {product.isOfficial && <span style={{ color: '#e4393c', fontWeight: '600', marginRight: 2 }}>自营</span>}
                    {product.name}
                  </div>
                  <div className="product-tags">
                    {product.tags.map(tag => (
                      <span key={tag} className={`product-tag ${tag === '国家补贴' ? 'national' : tag === '京补合约' ? 'jd-tag' : tag === '以旧换新' ? 'tradein-tag' : 'billion-tag'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="product-price-row">
                    <div className="product-price"><span>¥</span>{product.price.toLocaleString()}</div>
                    <button className="grab-btn">抢</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-products">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              <span>暂无符合条件的商品</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============ MAIN APP ============
export default function App() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [jumpToBrand, setJumpToBrand] = useState(null);

  const handleBrandClick = (brandId) => {
    // Map brand grid ids to sidebar filter ids
    const brandMap = {
      apple: 'apple', xiaomi: 'xiaomi', vivo: 'vivo',
      iqoo: 'vivo', samsung: 'apple', huawei: 'huawei',
      honor: 'honor', oppo: 'oppo', oneplus: 'oneplus', realme: 'realme',
    };
    const filterId = brandMap[brandId] || brandId;
    setJumpToBrand(filterId);

    // Scroll to super discount section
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
        <SuperDiscount initialBrand={jumpToBrand} />
      </div>
      <div style={{ height: 40 }} />
    </div>
  );
}
