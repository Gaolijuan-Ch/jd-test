// ============ Tab → 侧边栏品牌列表映射 ============
export const TAB_BRAND_MAP = {
  'national':         ['Apple','华为','iQOO','一加','OPPO','努比亚','荣耀','小米','联想moto','vivo','其他'],
  'jd':               ['Apple','华为','iQOO','一加','OPPO','努比亚','荣耀','小米','vivo','其他'],
  'tradein':          ['华为','iQOO','红魔','OPPO','魅族','努比亚','荣耀','联想moto','vivo','其他'],
  'billion':          ['华为','iQOO','一加','OPPO','魅族','努比亚','三星','荣耀','小米','其他'],
  'jd+national':      ['vivo','华为','荣耀','努比亚','小米','一加','OPPO','魅族','联想moto','其他'],
  'national+tradein': ['vivo','华为','荣耀','努比亚','小米','一加','OPPO','其他'],
  'all':              ['Apple','vivo','华为','荣耀','努比亚','小米','一加','三星','OPPO','魅族','其他'],
};

// ============ Tab ID → 显示名称 ============
export const TAB_LABEL_MAP = {
  national: '国家补贴',
  jd:       '京补合约',
  tradein:  '以旧换新',
  billion:  '百亿补贴',
};

// ============ 商品数据库（组合key|品牌名 → 商品列表）============
export const PRODUCTS_DB = {
  // 国家补贴
  'national|Apple': [
    { id: 'n_a1', name: '（A3288）256GB 黑色 支持移动联通电信5G', price: 5999, tags: ['国家补贴'], isOfficial: true,  emoji: '📱' },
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

  // 京补合约
  'jd|vivo':   [{ id: 'j_v1', name: 'vivo S30 12+512 薄荷青 多彩轻薄直屏 超级潜望', price: 2799, tags: ['京补合约'], isOfficial: true, emoji: '📲' }],
  'jd|OPPO':   [{ id: 'j_o1', name: 'OPPO A6c 6GB+128GB 幽兰紫', price: 899, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|荣耀':   [{ id: 'j_ho1', name: 'GT 荣耀幻影引擎 第三代骁龙8 荣耀AI绿洲护眼屏', price: 1999, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|小米':   [{ id: 'j_x1', name: '小米15 徕卡光学 Summilux高速镜头 骁龙8至尊', price: 3729, tags: ['京补合约'], isOfficial: true, emoji: '📲' }],
  'jd|Apple':  [{ id: 'j_a1', name: 'iPhone 17 256GB 黑色 合约版', price: 5499, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|华为':   [{ id: 'j_h1', name: 'Pura 80 Pro 合约版 512GB 砚黑', price: 6999, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|iQOO':   [{ id: 'j_iq1', name: 'iQOO 13 256GB 骁龙8至尊版 合约版', price: 4299, tags: ['京补合约'], isOfficial: true, emoji: '📲' }],
  'jd|一加':   [{ id: 'j_op1', name: '一加 15T 合约版 青野绿', price: 4699, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|努比亚': [{ id: 'j_nb1', name: '努比亚 Z70S 合约版', price: 4999, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],
  'jd|其他':   [{ id: 'j_qt1', name: '魅族 21 Pro 合约版 16GB+512GB', price: 3999, tags: ['京补合约'], isOfficial: true, emoji: '📱' }],

  // 以旧换新
  'tradein|vivo':    [{ id: 't_v1', name: 'iQOO Z10x 8+128 电竞手机', price: 299, tags: ['以旧换新'], isOfficial: false, emoji: '📲' }],
  'tradein|华为': [
    { id: 't_h1', name: 'Pura 80 12GB+512GB', price: 3799, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 't_h2', name: 'Pura 80 Pro 12GB+256GB', price: 4069, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 't_h3', name: 'Mate 80 12GB+256GB 曜石黑', price: 3879, tags: ['以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'tradein|荣耀':    [{ id: 't_ho1', name: 'Magic7 Pro 256GB 以旧换新优惠', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],
  'tradein|iQOO':    [{ id: 't_iq1', name: 'iQOO 13 Pro 以旧换新版', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📲' }],
  'tradein|红魔':    [{ id: 't_hm1', name: '红魔 10 Air 12GB+256GB 极客版', price: 2999, tags: ['以旧换新'], isOfficial: true, emoji: '🎮' }],
  'tradein|OPPO':    [{ id: 't_o1', name: 'Find X8 Pro 以旧换新版 256GB', price: 5499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],
  'tradein|魅族':    [{ id: 't_mz1', name: '魅族 21 Pro 16GB+512GB 以旧换新', price: 3699, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],
  'tradein|努比亚':  [{ id: 't_nb1', name: '努比亚 Z70 Ultra 以旧换新', price: 4999, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],
  'tradein|联想moto':[{ id: 't_lm1', name: '摩托罗拉 edge50 Pro 以旧换新', price: 2499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],
  'tradein|其他':    [{ id: 't_qt1', name: '三星 Galaxy S25 以旧换新 256GB', price: 5499, tags: ['以旧换新'], isOfficial: true, emoji: '📱' }],

  // 百亿补贴
  'billion|vivo':   [{ id: 'b_v1', name: '守护宝 K210 青蓝色 4G全网通 老年人手机带定', price: 136, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|华为':   [{ id: 'b_h1', name: '多亲（QIN）Qin3ultra 6G+128G 防沉迷学生手机', price: 988, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|荣耀':   [{ id: 'b_ho1', name: '飞利浦（PHILIPS）E588L 全网通4G老年机', price: 159, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|iQOO':   [{ id: 'b_iq1', name: '纽曼 V8 翻盖老年手机 超长待机4G老年机 2.8英', price: 139, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|小米':   [{ id: 'b_x1', name: '小米15 Ultra 百亿补贴版 512GB', price: 5999, tags: ['百亿补贴'], isOfficial: true, emoji: '📲' }],
  'billion|一加':   [{ id: 'b_op1', name: '一加 15T 百亿补贴 青野绿', price: 4899, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|OPPO':   [{ id: 'b_o1', name: 'Find X8 Ultra 百亿补贴版 512GB', price: 6499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|魅族':   [{ id: 'b_mz1', name: '魅族 21 Pro 百亿补贴 16+512GB', price: 3499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|努比亚': [{ id: 'b_nb1', name: '努比亚 Z70S Ultra 百亿补贴', price: 5499, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|三星':   [{ id: 'b_ss1', name: '三星 Galaxy S25 Ultra 12GB+256GB 钛金属黑', price: 8999, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],
  'billion|其他':   [{ id: 'b_qt1', name: 'TCL 50 Ultra HD 6G+128G 拂晓蓝', price: 699, tags: ['百亿补贴'], isOfficial: true, emoji: '📱' }],

  // 国家补贴 + 京补合约
  'jd+national|vivo':    [{ id: 'nj_v1', name: 'vivo S30 12+512 薄荷青 国补+京补合约', price: 2799, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📲' }],
  'jd+national|华为': [
    { id: 'nj_h1', name: '华为（HUAWEI）Pocket 2 优享版 12GB+512GB 大溪', price: 3849, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📱' },
    { id: 'nj_h2', name: '华为畅享80 256GB 曜金黑 6620mAh电池超能续', price: 1279, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' },
    { id: 'nj_h3', name: '华为（HUAWEI）Pura70 Pro 12GB+512GB 雪域白', price: 4149, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📱' },
  ],
  'jd+national|荣耀':    [{ id: 'nj_ho1', name: '荣耀 Magic7 Pro 合约+国补版', price: 4499, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|小米':    [{ id: 'nj_x1', name: '小米（MI）小米17 Ultra 徕卡全方位徕卡相机', price: 7999, tags: ['国家补贴','京补合约'], isOfficial: false, emoji: '📲' }],
  'jd+national|一加':    [{ id: 'nj_op1', name: '一加 15T 国补+合约版', price: 4599, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|OPPO':    [{ id: 'nj_o1', name: 'OPPO Find X8 国补+合约版', price: 5299, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|魅族':    [{ id: 'nj_mz1', name: '魅族 21 Pro 国补+合约版', price: 3499, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|努比亚':  [{ id: 'nj_nb1', name: '努比亚 Z70S Ultra 国补+合约', price: 5299, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|联想moto':[{ id: 'nj_lm1', name: '摩托罗拉 edge50s 国补+合约版', price: 2799, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],
  'jd+national|其他':    [{ id: 'nj_qt1', name: 'TCL 国补+合约版 6G+128G', price: 599, tags: ['国家补贴','京补合约'], isOfficial: true, emoji: '📱' }],

  // 国家补贴 + 以旧换新
  'national+tradein|vivo':    [{ id: 'nt_v1', name: 'iQOO Z10x 8+128 以旧换新+国补', price: 199, tags: ['国家补贴','以旧换新'], isOfficial: false, emoji: '📲' }],
  'national+tradein|华为': [
    { id: 'nt_h1', name: 'Pura 80 12GB+512GB 国补+以旧换新', price: 3599, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
    { id: 'nt_h2', name: 'Mate 80 12GB+256GB 国补+以旧换新', price: 3679, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' },
  ],
  'national+tradein|荣耀':  [{ id: 'nt_ho1', name: '荣耀 Magic7 Pro 国补+以旧换新', price: 4799, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' }],
  'national+tradein|小米':  [{ id: 'nt_x1', name: '小米15 Ultra 国补+以旧换新', price: 5999, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📲' }],
  'national+tradein|一加':  [{ id: 'nt_op1', name: '一加 15T 国补+以旧换新 至高优惠1200元', price: 3999, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' }],
  'national+tradein|OPPO':  [{ id: 'nt_o1', name: 'OPPO Find X8 Pro 国补+以旧换新', price: 5199, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' }],
  'national+tradein|努比亚':[{ id: 'nt_nb1', name: '努比亚 Z70Ultra 国补+以旧换新', price: 4799, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' }],
  'national+tradein|其他':  [{ id: 'nt_qt1', name: '三星 Galaxy S25 国补+以旧换新', price: 5299, tags: ['国家补贴','以旧换新'], isOfficial: true, emoji: '📱' }],
};

// 根据已选 Tab 数组计算组合 key（内部数据映射仍需排序保证获取到数据）
export function getComboKey(selectedTabs) {
  if (selectedTabs.length === 0) return 'all';
  return [...selectedTabs].sort().join('+');
}
