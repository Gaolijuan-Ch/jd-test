// 品牌数据
export const brands = [
  { id: 'apple', name: 'Apple', logo: 'https://img12.360buyimg.com/ling/jfs/t1/405292/9/15078/20888/69bcec6eFfc11cbeb/027642e2d0165704.png.webp' },
  { id: 'xiaomi', name: '小米', logo: 'https://img30.360buyimg.com/ling/jfs/t1/407148/32/1964/270257/69bd1d61Ff6b40b32/027632f2f37b01f5.png.webp' },
  { id: 'vivo', name: 'vivo', logo: 'https://img13.360buyimg.com/ling/jfs/t1/403988/6/21462/72616/69bcec47Fa9b16a9f/9a7c6a5d5d4f5e3d.png.webp' },
  { id: 'iqoo', name: 'iQOO', logo: 'https://img12.360buyimg.com/ling/jfs/t1/390561/12/22175/206025/69bcec47F2c8a7c5e/6b4e5d3c2a1f0e7d.png.webp' },
  { id: 'samsung', name: '三星', logo: 'https://img11.360buyimg.com/ling/jfs/t1/403822/19/21527/129168/69bcec47Fe99119ef/027642e2d0d68c8a.png.webp' },
  { id: 'huawei', name: '华为', logo: 'https://img11.360buyimg.com/ling/jfs/t1/403822/19/21527/129168/69bcec47Fe99119ef/027642e2d0d68c8a.png.webp' },
  { id: 'honor', name: '荣耀', logo: 'https://img12.360buyimg.com/ling/jfs/t1/405292/9/15078/20888/69bcec6eFfc11cbeb/027642e2d0165704.png.webp' },
  { id: 'oppo', name: 'OPPO', logo: 'https://img13.360buyimg.com/ling/jfs/t1/403988/6/21462/72616/69bcec47Fa9b16a9f/9a7c6a5d5d4f5e3d.png.webp' },
  { id: 'oneplus', name: '一加', logo: 'https://img12.360buyimg.com/ling/jfs/t1/390561/12/22175/206025/69bcec47F2c8a7c5e/6b4e5d3c2a1f0e7d.png.webp' },
  { id: 'realme', name: '真我', logo: 'https://img11.360buyimg.com/ling/jfs/t1/403822/19/21527/129168/69bcec47Fe99119ef/027642e2d0d68c8a.png.webp' },
];

// 补贴分类标签
export const subsidyTabs = [
  { id: 'national', label: '国家补贴' },
  { id: 'jd', label: '京补合约' },
  { id: 'tradein', label: '以旧换新' },
  { id: 'billion', label: '百亿补贴' },
];

// 左侧品牌筛选列表
export const brandFilters = [
  { id: 'apple', name: 'Apple' },
  { id: 'lenovo', name: '联想moto' },
  { id: 'realme', name: '真我' },
  { id: 'vivo', name: 'vivo' },
  { id: 'honor', name: '荣耀' },
  { id: 'xiaomi', name: '小米' },
  { id: 'huawei', name: '华为' },
  { id: 'oppo', name: 'OPPO' },
  { id: 'oneplus', name: '一加' },
];

// 商品数据（超值补贴区）
export const products = [
  // Apple
  {
    id: 1, brand: 'apple', brandLabel: 'Apple',
    name: '自营 Apple/苹果 iPhone 17（A3288）256GB 黑色 支持移动联通电信5G',
    price: 5999, originalPrice: 6999,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 2, brand: 'apple', brandLabel: 'Apple',
    name: '自营 Apple/苹果 iPhone 17 256GB 白色 支持移动联通电信5G',
    price: 5999, originalPrice: 7199,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 3, brand: 'apple', brandLabel: 'Apple',
    name: '自营 Apple/苹果 iPhone 17e（A3635）256GB 黑色',
    price: 4499, originalPrice: 5499,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 4, brand: 'apple', brandLabel: 'Apple',
    name: '自营 Apple/ 苹果【需激活】iPhone 17e',
    price: 4499, originalPrice: 5299,
    tags: ['国家补贴'],
    tabs: ['national'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 5, brand: 'apple', brandLabel: 'Apple',
    name: '自营 Apple/苹果 iPhone 16 Plus（A3291）128GB 群青色',
    price: 5299, originalPrice: 6399,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 华为
  {
    id: 6, brand: 'huawei', brandLabel: '华为',
    name: '自营 华为 Mate 70 Pro+ 512GB 砚黑 支持移动联通电信5G',
    price: 8999, originalPrice: 9999,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 7, brand: 'huawei', brandLabel: '华为',
    name: '自营 华为 nova 13 Pro 256GB 苍穹黑 超薄直屏旗舰',
    price: 3499, originalPrice: 3999,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 小米
  {
    id: 8, brand: 'xiaomi', brandLabel: '小米',
    name: '自营 小米15 Ultra 512GB 钛金属 徕卡全焦段大师镜头',
    price: 6499, originalPrice: 7299,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 9, brand: 'xiaomi', brandLabel: '小米',
    name: '自营 小米14 256GB 黑色 徕卡光学镜头',
    price: 3299, originalPrice: 3999,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // vivo
  {
    id: 10, brand: 'vivo', brandLabel: 'vivo',
    name: '自营 vivo X200 Ultra 512GB 白月光 蔡司超级长焦',
    price: 6999, originalPrice: 7999,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 11, brand: 'vivo', brandLabel: 'vivo',
    name: '自营 vivo S20 Pro 256GB 冰蓝 3D超薄直屏',
    price: 2999, originalPrice: 3599,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 荣耀
  {
    id: 12, brand: 'honor', brandLabel: '荣耀',
    name: '自营 荣耀Magic7 Pro 512GB 黑色 AI旗舰手机',
    price: 5499, originalPrice: 6299,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 13, brand: 'honor', brandLabel: '荣耀',
    name: '自营 荣耀X70 256GB 星际蓝 国家补贴 5G手机',
    price: 1699, originalPrice: 2099,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // OPPO
  {
    id: 14, brand: 'oppo', brandLabel: 'OPPO',
    name: '自营 OPPO Find X8 Pro 256GB 星云紫 超光影三主摄',
    price: 5999, originalPrice: 6999,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  {
    id: 15, brand: 'oppo', brandLabel: 'OPPO',
    name: '自营 OPPO A3i 6GB+128GB 深空紫 5G手机',
    price: 999, originalPrice: 1299,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 一加
  {
    id: 16, brand: 'oneplus', brandLabel: '一加',
    name: '自营 一加 15T 青野绿 骁龙8至尊版 5G手机',
    price: 5199, originalPrice: 5999,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 联想moto
  {
    id: 17, brand: 'lenovo', brandLabel: '联想moto',
    name: '自营 摩托罗拉 edge50s 12GB+512GB 暗夜黑 5G AI手机',
    price: 2999, originalPrice: 3599,
    tags: ['国家补贴'],
    tabs: ['national', 'tradein'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
  // 真我
  {
    id: 18, brand: 'realme', brandLabel: '真我',
    name: '自营 realme GT7 Pro 512GB 熔岩黑 骁龙8至尊版',
    price: 3999, originalPrice: 4699,
    tags: ['国家补贴'],
    tabs: ['national', 'billion'],
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '抢',
    isOfficial: true,
  },
];

// 今日热点
export const hotTopics = [
  { id: 1, rank: 1, title: '大内存手机直降', tag: '热', tagColor: '#e4393c' },
  { id: 2, rank: 2, title: '华为畅享 90 Pro…', tag: '新', tagColor: '#00a650' },
  { id: 3, rank: 3, title: '一加 15T新品上市', tag: '新', tagColor: '#00a650' },
  { id: 4, rank: 4, title: '苹果17送电池保', tag: null, tagColor: null },
  { id: 5, rank: 5, title: 'iPhone Fold预计…', tag: '热', tagColor: '#e4393c' },
];

// 新品速递
export const newProducts = [
  {
    id: 1,
    name: '一加 15T',
    subtitle: '24期免息',
    price: 5199,
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: 'NEW',
    bgColor: 'linear-gradient(135deg, #8dc63f 0%, #6aaa2e 100%)',
  },
  {
    id: 2,
    name: 'vivo X300 Ultra',
    subtitle: '预约享优惠',
    date: '03/20',
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '预约',
  },
  {
    id: 3,
    name: '一加 Ace 5',
    subtitle: '预约享优惠',
    date: '03/0X',
    image: 'https://img14.360buyimg.com/n1/jfs/t1/116588/29/43810/97356/67e84ff3Fe0db10ab/e42c50a9c71ef59d.jpg',
    badge: '预约',
  },
];
