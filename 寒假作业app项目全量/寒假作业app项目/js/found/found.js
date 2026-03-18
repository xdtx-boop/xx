
export class FoundRender {
    constructor() {
        this.init()
        this.addEvent()
        this.getData1()
        this.getData2()
        this.getData3()
    }
    init() {
        this.blistEle = document.querySelector('.blist>ol')
        this.yourloveEle = document.querySelector('.yourlove>ol')
        this.merchantCla = document.querySelector('.merchant')
        this.merchantCla2 = document.querySelector('.merchant2')
        this.navLisEle = document.querySelectorAll('nav>ol>li')
    }
    addEvent() {
        this.navLisEle.forEach(item => {
            item.addEventListener('click', this.navLisEleClickFun.bind(this))
        })
    }
    navLisEleClickFun(e) {
        // e.target.parentElement.children
        Array.from(e.target.parentElement.children).forEach(item => {
            item.classList.remove('li')
        })
        e.target.classList.add('li')
    }
    async getData1() {
        let res = await axios.get("http://localhost:3000/productPushData")
        let str1 = ''
        res.data.itemsFirstRow.map(item => {
            str1 += `
             <li>
                <div><img src="${item.src}" alt=""></div>
                <p class="multiline-ellipsis">${item.title}</p>
                <p><span>￥${item.priceCurrent}</span> <del>￥${item.priceOriginal}</del></p>
             </li>
            `
        })
        let str2 = ''
        res.data.itemsSecondRow.map(item => {
            str2 += `
            <li>
                <div><img src="${item.src}" alt=""></div>
                <p class="multiline-ellipsis">${item.title}</p>
                <p><span>￥${item.priceCurrent}</span> <del>￥${item.priceOriginal}</del></p>
             </li>
            `
        })
        this.blistEle.innerHTML = `
        <li>
          <ol>${str1} </ol>
        </li>
         <li>
          <ol>${str2} </ol>
        </li>
        `
    }
    async getData2() {
        let res = await axios.get('http://localhost:3000/recommendationsList')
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
    }
    async getData3() {
        let res = await axios.get('http://localhost:3000/cardList')
        let str1 = ''
        let str2 = ''
        res.data.map(item => {
            if (item.content) {
                str1 += `
              <li>
                <div class="top">
                    <div class="left">
                        <img src="${item.author.avatar}" alt="">
                        <div>
                            <h2>${item.author.name}</h2>
                            <p>${item.postTime}</p>
                        </div>
                    </div>
                    <div class="right">
                        <span>关注</span>
                    </div>
                </div>
                <h2>${item.content.text}</h2>
                <ol>
                ${item.content.imgList.map(item => ` <li><img src="${item.src}" alt=""></li>`).join('')}
                </ol>
            </li>
            `
            } else {
                str2 += `
                 <li>
                <div class="top">
                    <div class="left">
                        <img src="${item.author.avatar}" alt="">
                        <div>
                            <h2>${item.author.name}</h2>
                            <p>${item.postTime}</p>
                        </div>
                    </div>
                    <div class="right">
                        <span>关注</span>
                    </div>
                </div>
                <ol class="bottom">
                ${item.productList.map(item => `
                   <li>
                        <div><img src="${item.src}" alt=""></div>
                        <div>
                            <h2>${item.title}</h2>
                            <p><span>${item.viewCount}人浏览</span><span>${item.itemNumber}件宝贝</span></p>
                        </div>
                    </li>
                    `).join('')}
                 
                </ol>
            </li>
            `
            }
            this.merchantCla.innerHTML = str1
            this.merchantCla2.innerHTML = str2
        })
    }
}