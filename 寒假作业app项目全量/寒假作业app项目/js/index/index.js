

export class IndexRender {
    constructor() {
        this.init()
        this.getData1()
        this.getData2()
        this.getData3()
    }
    init() {
        this.specialeventClass = document.querySelector('.specialevent')
        this.yourloveEle = document.querySelector('.yourlove ol')
        this.districtEle = document.querySelector('.district')
    }
    // 第一部分数据
    async getData1() {
        try {
            let res = await axios.get('http://localhost:3000/productShowcases')
            let productShowcases = res.data
            let str = ''
            productShowcases.map(item => {
                let innerStr = ''
                item.items.map(item => {
                    innerStr = innerStr + `
                    <li>
                        <img src="${item.src}" alt="${item.title}">
                        <p class="multiline-ellipsis">${item.title}</p>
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
        } catch (e) { console.log(e.message) }
    }
    // 第二部分数据
    async getData2() {
        try {
            let res = await axios.get('http://localhost:3000/mightLikeList')
            let str = ''
            res.data.map(item => {
                str = str + `
             <li>
                <div><img src="${item.url}" alt=""></div>
                <p class="multiline-ellipsis">${item.desc}</p>
                <div><span>￥${item.currentPrice} <del>￥${item.originalPrice}</del></span><span>${item.comments}评论</span></div>
             </li>
                `
            })
            this.yourloveEle.innerHTML = str
            // console.log(this.yourloveEle)
        } catch (e) {
            console.log(e.message)
        }

    }
    async getData3() {
        let res = await axios.get('http://localhost:3000/navIconList')
        let str = ''
        res.data.map(item => {
            str += `
            <li><img src="${item.src}" alt="${item.title}">
                <p>${item.title}</p>
            </li>
            `
        })
        this.districtEle.innerHTML = str
    }

}