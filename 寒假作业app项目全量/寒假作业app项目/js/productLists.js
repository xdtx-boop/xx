class Product {
    constructor(url, desc, currentPrice, originalPrice, comments) {
        this.url = url
        this.desc = desc
        this.currentPrice = currentPrice
        this.originalPrice = originalPrice
        this.comments = comments
    }
}
// 我的->为您推荐
const recommendationsList = [
    new Product('../img/pd/pd-zf-6.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/pd-zf-7.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/pd-zf-8.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/pd-zf-9.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
]
// 首页->猜您喜欢
const mightLikeList = [
    new Product('../img/pd/sf-15.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-14.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-13.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-12.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-11.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-10.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-9.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-8.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
]
// 发现->好货推荐
const recommendedGoodsList = [
    new Product('../img/pd/sf-15.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-14.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-13.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-12.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-11.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-10.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-9.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-8.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-16.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-17.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-18.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-19.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-20.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-21.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-22.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
    new Product('../img/pd/sf-23.jpg', 'KOBE LETTUCE 秋冬新款 女士日系甜美纯色半高领宽松套头', 399.99, 495.65, 986),
]


class YourLove {

    constructor(element, dataArr) {
        this.init(element, dataArr)
        this.render()
    }

    // 初始化dom
    init(element, dataArr) {
        this.yourloveList = element
        this.dataArr = dataArr
    }
    render() {
        let str = ''
        this.dataArr.map(item => {
            str = str + `
             <li>
                <div><img src="${item.url}" alt=""></div>
                <p class="multiline-ellipsis">${item.desc}</p>
                <div><span>￥${item.currentPrice} <del>￥${item.originalPrice}</del></span><span>${item.comments}评论</span></div>
             </li>
            `
        })

        this.yourloveList.innerHTML = str
    }
}




export default {
    recommendationsList,
    mightLikeList,
    recommendedGoodsList,
    YourLove
}



