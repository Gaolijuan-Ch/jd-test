import React from 'react';
import { FireIcon } from './icons.jsx';
import { hotTopics } from '../data/products.js';

const HotTopics = () => (
  <div className="hot-topics section-fadein">
    <div className="section-header">
      <div className="section-title"><FireIcon />今日热点</div>
      <div className="section-action">
        <span style={{ color: '#f5a623' }}>🪙</span> 每日抽京豆 ▶
      </div>
    </div>
    <div className="topic-grid">
      {hotTopics.slice(0, 4).map(topic => (
        <div className="topic-item" key={topic.id}>
          <span className={`topic-rank rank-${topic.rank}`}>{topic.rank}</span>
          <span className="topic-title">{topic.title}</span>
          {topic.tag && <span className="topic-tag" style={{ background: topic.tagColor }}>{topic.tag}</span>}
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
      <div className="topic-item">
        <span className="topic-rank rank-5">5</span>
        <span className="topic-title">{hotTopics[4]?.title}</span>
        {hotTopics[4]?.tag && <span className="topic-tag" style={{ background: hotTopics[4].tagColor }}>{hotTopics[4].tag}</span>}
      </div>
      <div className="more-topics"><span>···</span> 更多热点 ▾</div>
    </div>
  </div>
);

export default HotTopics;
