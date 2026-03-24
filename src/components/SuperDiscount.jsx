import React, { useState, useMemo } from 'react';
import { TAB_BRAND_MAP, TAB_LABEL_MAP, PRODUCTS_DB, getComboKey } from '../data/subsidyData';

// 商品标签颜色映射
const TAG_CLASS = {
  '国家补贴': 'national',
  '京补合约': 'jd-tag',
  '以旧换新': 'tradein-tag',
  '百亿补贴': 'billion-tag',
};

const SuperDiscount = () => {
  // Use array to preserve selection order
  const [selectedTabs, setSelectedTabs] = useState(['national']);
  const [activeBrand, setActiveBrand] = useState(null);

  const comboKey = getComboKey(selectedTabs);
  const currentBrands = TAB_BRAND_MAP[comboKey] || TAB_BRAND_MAP['all'];

  // activeBrand === null → 展示当前 combo 下所有品牌商品（汇总）
  // activeBrand 已选 → 只展示该品牌商品
  const effectiveBrand = currentBrands.includes(activeBrand) ? activeBrand : null;
  const filteredProducts = effectiveBrand
    ? (PRODUCTS_DB[`${comboKey}|${effectiveBrand}`] || [])
    : currentBrands.flatMap(b => PRODUCTS_DB[`${comboKey}|${b}`] || []);

  const tagLabel = useMemo(() => {
    if (selectedTabs.length === 0) return '全部';
    return selectedTabs.map(t => TAB_LABEL_MAP[t]).join('+');
  }, [selectedTabs]);

  const handleTabToggle = (tabId) => {
    setSelectedTabs(prev => {
      // --- 取消选中 ---
      if (prev.includes(tabId)) {
        // 如果当前是最后一个选中的标签，不允许取消，直接返回原数组
        if (prev.length === 1) return prev;
        return prev.filter(t => t !== tabId);
      }

      // --- 选中逻辑（仅允许两种叠加组合）---

      // 百亿补贴：始终独占
      if (tabId === 'billion') {
        return ['billion'];
      }

      // 国家补贴：可与 jd 或 tradein 叠加（不能与 billion 叠加）
      if (tabId === 'national') {
        if (prev.includes('billion')) return ['national']; // 替换 billion
        return [...prev, 'national'];
      }

      // jd / tradein：只能与 national 叠加，不能相互叠加
      if (tabId === 'jd' || tabId === 'tradein') {
        if (prev.includes('billion')) return [tabId]; // 替换 billion
        if (prev.includes('national')) {
          // 只保留 national，加上当前点击的 tab，顺序就是 [national, 当前]
          return ['national', tabId];
        }
        // national 未选中：单独选中
        return [tabId];
      }

      return prev;
    });
    setActiveBrand(null);
  };

  const getTabClass = (tabId) => {
    const isActive = selectedTabs.includes(tabId);
    if (!isActive) return 'subsidy-tab inactive';
    return `subsidy-tab ${tabId === 'national' ? 'active-green' : 'active-red'}`;
  };

  return (
    <div className="super-discount section-fadein">
      {/* 标题栏 */}
      <div className="discount-header">
        <div className="discount-title-row">
          <div className="discount-title">
            <h3>补贴专区</h3>
          </div>
          <div className="national-tag">
            * <span>{tagLabel}</span>
          </div>
        </div>

        {/* Tab 筛选栏 */}
        <div className="subsidy-tabs">
          <div className="subsidy-tab-wrap">
            <button className={getTabClass('national')} onClick={() => handleTabToggle('national')}>国家补贴</button>
          </div>
          <div className="subsidy-tab-wrap">
            <button className={getTabClass('jd')} onClick={() => handleTabToggle('jd')}>京补合约</button>
          </div>
          <div className="subsidy-tab-wrap tradein-wrap">
            <span className="van-badge">可叠加国补</span>
            <button className={getTabClass('tradein')} onClick={() => handleTabToggle('tradein')}>以旧换新</button>
          </div>
          <div className="subsidy-tab-wrap">
            <button className={getTabClass('billion')} onClick={() => handleTabToggle('billion')}>百亿补贴</button>
          </div>
        </div>
      </div>

      {/* 主体：左侧品牌栏 + 右侧商品列表 */}
      <div className="discount-body">
        {/* 左侧品牌侧边栏 */}
        <div className="brand-sidebar">
          {currentBrands.map(brandName => (
            <div
              key={brandName}
              className={`sidebar-brand-item${activeBrand === brandName ? ' active' : ''}`}
              onClick={() => setActiveBrand(prev => prev === brandName ? null : brandName)}
            >
              {brandName}
            </div>
          ))}
        </div>

        {/* 右侧商品列表 */}
        <div className="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, idx) => (
              <div className="product-card" key={product.id} style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className="product-img-wrap">
                  <span className="product-img-placeholder">{product.emoji || '📱'}</span>
                </div>
                <div className="product-info">
                  <div className="product-name">
                    {product.isOfficial && <span style={{ color: '#e4393c', fontWeight: 600, marginRight: 2 }}>自营</span>}
                    {product.name}
                  </div>
                  <div className="product-tags">
                    {product.tags.map(tag => (
                      <span key={tag} className={`product-tag ${TAG_CLASS[tag] || 'national'}`}>{tag}</span>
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
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>
              <span>暂无符合条件的商品</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperDiscount;
