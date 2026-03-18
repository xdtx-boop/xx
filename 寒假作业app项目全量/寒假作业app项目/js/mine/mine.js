

export class MineRender {
    constructor() {
        this.init()
        this.getData1()
        this.getData2()
        this.getData3()
    }
    init() {
        this.yourloveEle = document.querySelector('.yourlove ol')
        this.bottomEle = document.querySelector('.order .bottom')
        this.functionEle = document.querySelector('.function ol')
    }
    async getData1() {
        let res = await axios.get("http://localhost:3000/recommendationsList")
        let str = ''
        res.data.map(item => {
            str += `
           <li>
                <div><img src="${item.url}" alt=""></div>
                <p class="multiline-ellipsis">${item.desc}</p>
                <div><span>￥${item.currentPrice} <del>￥${item.originalPrice}</del></span><span>${item.comments}评论</span></div>
             </li>
            `
        })
        this.yourloveEle.innerHTML = str
    }
    async getData2() {
        let res = await axios.get("http://localhost:3000/orderFunList")
        let str = ''
        res.data.map(item => {
            str += `
                <li>
                    <div><img src="${item.src}" alt=""></div>
                    <p>${item.title}</p>
                </li>
            `
        })
        this.bottomEle.innerHTML = str
    }
    async getData3() {
        let res = await axios.get('http://localhost:3000/mainFunList')
        let str = ''
        res.data.map(item => {
            str += `
                <li>
                    <div><img src="${item.src}" alt=""></div>
                    <p>${item.title}</p>
                </li>
            `
        })
        this.functionEle.innerHTML = str
    }
}