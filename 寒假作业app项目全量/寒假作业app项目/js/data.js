// ==================== 基础配置 ====================
const IMAGE_BASE_PATH = '../img';

/* ==================== 首页数据 ==================== */
// 首页 - 精选专场（纯图片展示）
const curatedShowcase = {
  titleImage: { src: `${IMAGE_BASE_PATH}/icon/i-i1.png`, alt: '精选专场' },
  items: [
    { src: `${IMAGE_BASE_PATH}/ad/tou-6.jpg`, alt: '户外运动' },
    { src: `${IMAGE_BASE_PATH}/ad/tou-5.jpg`, alt: '精选好书' },
    { src: `${IMAGE_BASE_PATH}/ad/tou-4.jpg`, alt: '潮流数码' },
    { src: `${IMAGE_BASE_PATH}/ad/tou-3.jpg`, alt: '母婴专场' },
    { src: `${IMAGE_BASE_PATH}/ad/tou-2.jpg`, alt: '品质家电' },
    { src: `${IMAGE_BASE_PATH}/ad/tou-1.jpg`, alt: '食品节日' }
  ]
};

// 首页 - 商品分类展示（带商品）
const productShowcases = [
  {
    titleImage: { src: `${IMAGE_BASE_PATH}/icon/i-i2.png`, alt: '家电专场' },
    bannerImage: { src: `${IMAGE_BASE_PATH}/pd/cf-4.jpg`, alt: '家电大促销' },
    items: [
      { src: `${IMAGE_BASE_PATH}/pd/pd-zf-6.jpg`, title: '自动滚筒洗衣机变频 碳晶银 蒸蒸蒸蒸', priceCurrent: 4999, priceOriginal: 5699 },
      { src: `${IMAGE_BASE_PATH}/pd/pd-zf-7.jpg`, title: '科克兰 盐焗烘烤开心果1.36千克', priceCurrent: 99, priceOriginal: 198 },
      { src: `${IMAGE_BASE_PATH}/pd/pd-zf-8.jpg`, title: '榙榙 咸鸭蛋黄饼干 80克/袋', priceCurrent: 12.9, priceOriginal: 49 },
      { src: `${IMAGE_BASE_PATH}/pd/pd-zf-9.jpg`, title: '唯他可可 椰汁饮料 330毫升', priceCurrent: 189, priceOriginal: 299 }
    ]
  },
  {
    titleImage: { src: `${IMAGE_BASE_PATH}/icon/i-i3.png`, alt: '美妆护肤' },
    bannerImage: { src: `${IMAGE_BASE_PATH}/pd/cf-5.jpg`, alt: '大腕化妆品套餐' },
    items: [
      { src: `${IMAGE_BASE_PATH}/pd/sf-31.jpg`, title: 'Whoo 后 秘贴焕然新生精华液护护护护', priceCurrent: 349, priceOriginal: 499 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-32.jpg`, title: 'Sulwhasoo 雪花秀 润燥精华60000', priceCurrent: 99, priceOriginal: 198 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-17.jpg`, title: '雅诗兰黛 红石榴护肤三件套 红红红红', priceCurrent: 399, priceOriginal: 999 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-18.jpg`, title: 'Whoo 后 拱水 水妍护肤肤肤肤', priceCurrent: 189, priceOriginal: 299 }
    ]
  },
  {
    titleImage: { src: `${IMAGE_BASE_PATH}/icon/i-i4.png`, alt: '时尚女装' },
    bannerImage: { src: `${IMAGE_BASE_PATH}/pd/cf-7.jpg`, alt: '秋冬新款上新' },
    items: [
      { src: `${IMAGE_BASE_PATH}/pd/sf-25.jpg`, title: 'LA女士宽松毛衣纯色针织衫外套套套套', priceCurrent: 249, priceOriginal: 499 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-26.jpg`, title: 'FIRSTMIX秋季新款宽松圆领女式式式式', priceCurrent: 99, priceOriginal: 198 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-27.jpg`, title: 'maxwin 马威 女式八分袖针织连衣裙', priceCurrent: 122.9, priceOriginal: 149 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-28.jpg`, title: '唯他可可 椰汁饮料 330毫升', priceCurrent: 189, priceOriginal: 299 }
    ]
  },
  {
    titleImage: { src: `${IMAGE_BASE_PATH}/icon/i-i5.png`, alt: '家具家装' },
    bannerImage: { src: `${IMAGE_BASE_PATH}/pd/cf-8.jpg`, alt: '家装狂欢节' },
    items: [
      { src: `${IMAGE_BASE_PATH}/pd/sf-20.jpg`, title: 'nissen凹凸纵横弹性沙发套', priceCurrent: 31149, priceOriginal: 11499 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-21.jpg`, title: '日本NITORI尼达利三折坐垫 长长长长', priceCurrent: 1199, priceOriginal: 1198 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-22.jpg`, title: '商城精选 对伴沙发', priceCurrent: 2399, priceOriginal: 9999 },
      { src: `${IMAGE_BASE_PATH}/pd/sf-23.jpg`, title: '商城精选 韵列沙发三人人人人', priceCurrent: 9189, priceOriginal: 21499 }
    ]
  }
];

/* ==================== 发现好货页数据 ==================== */
// 未来已来
const productPushData = {
  bannerImage: { src: `${IMAGE_BASE_PATH}/pd/cf-6.jpg`, alt: '未来已来' },
  itemsFirstRow: [
    { src: `${IMAGE_BASE_PATH}/pd/sf-20.jpg`, title: 'nissen凹凸纵横弹性沙发套', priceCurrent: 31149, priceOriginal: 11499 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-21.jpg`, title: '日本NITORI尼达利三折坐垫 长长长长', priceCurrent: 1199, priceOriginal: 1198 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-22.jpg`, title: '商城精选 对伴沙发商城精选 对伴沙发', priceCurrent: 2399, priceOriginal: 9999 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-23.jpg`, title: '商城精选 韵列沙发三人人人人', priceCurrent: 9189, priceOriginal: 21499 }
  ],
  itemsSecondRow: [
    { src: `${IMAGE_BASE_PATH}/pd/sf-19.jpg`, title: 'nissen凹凸纵横弹性沙发套', priceCurrent: 31149, priceOriginal: 11499 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-18.jpg`, title: '日本NITORI尼达利三折坐垫 长长长长', priceCurrent: 1199, priceOriginal: 1198 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-17.jpg`, title: '商城精选 对伴沙发商城精选 对伴沙发', priceCurrent: 2399, priceOriginal: 9999 },
    { src: `${IMAGE_BASE_PATH}/pd/sf-16.jpg`, title: '商城精选 韵列沙发三人人人人', priceCurrent: 9189, priceOriginal: 21499 }
  ]
};


export class ProductShowcasesRender {
  constructor() {
    this.init()
    this.render()
  }
  init() {
    this.specialeventClass = document.querySelector('.specialevent')
  }
  render() {
    let str = ''
    productShowcases.map(item => {
      let innerStr = ''
      item.items.map(item => {
        innerStr = innerStr + `
                    <li>
                        <img src="${item.src}" alt="${item.title}">
                        <p>${item.title}</p>
                        <p>￥${item.priceCurrent} <del>￥${item.priceOriginal}</del></p>
                    </li>
        `
      })

      str = str + `
        <li>
                <div class="title">
                    <img src="${item.titleImage.src}" alt="${item.titleImage.alt}">
                </div>
     
                <div class="pg">
                    <img src="${item.bannerImage.src}" alt="${item.bannerImage.alt}">
                </div>
                <ol class="shoplist">
                   ${innerStr}
                </ol>
            </li>
      `
    })
    this.specialeventClass.innerHTML = str
  }

}