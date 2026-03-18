
export class cartRender {
    constructor() {
        this.init()
        this.getDataAndRender()
        this.addEvent()
    }
    init() {
        this.outerCla = document.querySelector('.outer')
        this.settleInnerEle = document.querySelector('.settle-inner')
        this.data = null
    }
    addEvent() {
        this.outerCla.addEventListener('click', this.outerClaClickFun.bind(this))
        this.settleInnerEle.addEventListener('click', this.settleInnerEleClickFun.bind(this))
        window.onbeforeunload = () => {
            axios.patch('http://localhost:3000/cartList/1', {
                data: this.data
            })
        }
    }
    // 商品部分点击事件
    outerClaClickFun(e) {
        // console.log(e.target)
        if (e.target.className == 'inner-check') {
            this.innerCheck(e.target)
        } else if (e.target.className == 'outer-check') {
            this.outerCheck(e.target)
        } else if (e.target.className == 'jian') {
            this.jianClick(e.target.parentElement)
        } else if (e.target.className == "jia") {
            this.jiaClick(e.target.parentElement)
        } else if (e.target.className == 'numInput') {
            e.target.select()
            e.target.addEventListener('input', this.numInputIptFun.bind(this))
            e.target.addEventListener('blur', this.numInputBlurFun.bind(this))
            e.target.addEventListener('keyup', this.numInputKeyup.bind(this))
        }
    }
    // 键盘抬起事件
    numInputKeyup(e) {
        if (e.key == 'Enter') e.target.blur()
    }
    // 失去焦点事件
    numInputBlurFun(e) {
        let [indexOut, indexIn] = e.target.parentElement.dataset.index.split(',')
        if (isNaN(e.target.value) || e.target.value == '' || e.target.value < 1 || e.target.value > 999) {
            e.target.value = this.data[indexOut].productList[indexIn].sum
            return
        }
        this.data[indexOut].productList[indexIn].sum = e.target.value
        this.Render()
    }
    //输入事件
    numInputIptFun(e) {
        if (e.target.value.length > 3) e.target.value = e.target.value.slice(0, 3)
    }
    // 减号点击事件
    jianClick(e) {
        let [indexOut, indexIn] = e.dataset.index.split(',')
        if (this.data[indexOut].productList[indexIn].sum == 1) return
        this.data[indexOut].productList[indexIn].sum--
        this.Render()
    }
    // 加号点击事件
    jiaClick(e) {
        let [indexOut, indexIn] = e.dataset.index.split(',')
        if (this.data[indexOut].productList[indexIn].sum == 999) return
        this.data[indexOut].productList[indexIn].sum++
        this.Render()
    }
    // 结算部分点击事件
    settleInnerEleClickFun(e) {
        if (e.target.className == 'all-check') {
            let allCheckedFlag = !this.data.every(item => item.productList.every(item => item.ischecked == true))
            this.data.forEach(item => item.productList.forEach(item => item.ischecked = allCheckedFlag))
            this.Render()
        }
    }
    // 选择商店全部商品
    outerCheck(e) {
        let selectFlag = !this.data[e.dataset.index].productList.every(item => item.ischecked == true)
        this.data[e.dataset.index].productList.map(item => {
            item.ischecked = selectFlag
        })
        this.Render()
    }
    // 选择商品
    innerCheck(e) {
        let [indexOut, indexIn] = e.dataset.index.split(',')
        this.data[indexOut].productList[indexIn].ischecked = !this.data[indexOut].productList[indexIn].ischecked
        this.Render()
    }
    // 获取数据并渲染页面
    async getDataAndRender() {
        await this.getData()
        this.Render()
    }
    // 获取数据
    async getData() {
        let res = await axios.get('http://localhost:3000/cartList')
        this.data = res.data[0].data
    }
    // 渲染商品
    productListRender() {
        let str = ''
        this.data.map((item, indexOut) => {
            let priceAll = item.productList.reduce((sum, item) => {
                if (item.ischecked)
                    return sum + item.price * item.sum
                else return sum + 0
            }, 0)
            let stroeChecked = item.productList.every(item => item.ischecked == true)
            str += `
            <li id="${item.id}">
                <div class="store">
                    <div>
                        <div class="left">
                            <div><img src="../img/icon/icon_radio${!stroeChecked ? '3' : '4'}.png" alt="" class="outer-check" data-index="${indexOut}"></div>
                            <div><img src="../img/tabIcon/icon-kin.png" alt=""><span>${item.store}</span></div>
                        </div>
                        <div class="right"><span>领劵</span> <span>编辑</span></div>
                    </div>
                </div>
                <ol class="product">
                ${item.productList.map((item, indexIn) => `
                     <li id="${item.id}">
                        <div class="inner">
                            <div><img src="../img/icon/icon_radio${!item.ischecked ? '3' : '4'}.png" alt=""  class="inner-check" data-index="${indexOut},${indexIn}"></div>
                            <div><img src="${item.src}" alt=""></div>
                            <div>
                                <h2>${item.title}</h2>
                                <p><span>重量:${item.weight}kg</span><span>颜色:${item.color}</span><span>版本:${item.version}英寸</span></p>
                                <div><span>￥${item.price}</span> <span data-index="${indexOut},${indexIn}"><span class="jian">-</span><input type="text" class="numInput"
                                            value="${item.sum}"><span class="jia">+</span></span></div>
                            </div>
                        </div>
                    </li>
                    `).join('')}
                </ol>
                 <div class="sum">
                    <div><span>本店总计：￥</span><span>${priceAll}</span></div>
                </div>
            </li>
            `
        })
        this.outerCla.innerHTML = str
        // this.numInputEle = document.querySelector('numInput')
    }
    // 渲染总价格
    allPriceRender() {
        let allSelectFlag = this.data.every(item => item.productList.every(item => item.ischecked == true))
        let price = this.data.reduce((sum, item) => {
            return sum + item.productList.reduce((sum, item) => {
                if (item.ischecked)
                    return sum + item.price * item.sum
                else return sum + 0
            }, 0)
        }, 0)
        this.settleInnerEle.innerHTML = `    <div class="a">
                        <div><img src="../img/icon/icon_radio${allSelectFlag ? '4' : '3'}.png" alt="" class="all-check"></div>
                    <span>全选</span>
                    <span>合计：${price}</span>
                </div>
                <div class="b">结算</div>
            </div>`
    }
    // 渲染商品和总价格
    Render() {
        this.productListRender()
        this.allPriceRender()
    }
}