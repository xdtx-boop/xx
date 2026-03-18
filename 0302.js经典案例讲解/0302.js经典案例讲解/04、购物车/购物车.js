class Cart {
    //静态属性
    goodsEle = document.getElementById('goods')
    titleEle = document.getElementById('title')
    priceEle = document.getElementById('price')
    addcartEle = document.getElementById('addcart')
    selectAllEle = document.getElementById('selectAll')
    delallEle = document.getElementById('delall')
    countEle = document.getElementById('count')
    amountEle = document.getElementById('amount')


    // 初始化构造函数
    constructor(shopList) {
        this.shopList = JSON.parse(localStorage.getItem('shopList')) || shopList
        this.gender()
        this.addEvent()
    }
    // 方法
    addEvent() {
        this.addcartEle.addEventListener('click', this.addCartFun.bind(this))
        this.selectAllEle.addEventListener('change', this.selectAllFun.bind(this))
        this.goodsEle.addEventListener('click', this.ckboxsFun.bind(this))
        this.goodsEle.addEventListener('click', this.ckboxsIsAllCheckFun.bind(this))
        this.goodsEle.addEventListener('click', this.addOneFun.bind(this))
        this.goodsEle.addEventListener('click', this.reduceOneFun.bind(this))
        this.goodsEle.addEventListener('change', this.changeNumFun.bind(this))
        this.goodsEle.addEventListener('click', this.delFun.bind(this))
        this.delallEle.addEventListener('click', this.delallFun.bind(this))
    }
    // 统计已勾选的商品数及价格
    total() {
        let totalNum = 0;
        let totalPrice = 0;
        this.shopList.map((item) => {
            if (item.isCheck) {
                totalNum += item.num
                totalPrice += item.num * item.price
            }
        })
        this.countEle.innerHTML = totalNum
        this.amountEle.innerHTML = totalPrice
    }
    // 清空所有
    delallFun() {
        this.shopList = []
        this.gender()
    }
    // 删除
    delFun(e) {
        if (e.target.name == 'del') {
            let id = e.target.parentNode.parentNode.id
            this.shopList = this.shopList.filter((item) => {
                return item.id != id
            })
            // 调用单选影响全选函数
            this.ckboxsIsAllCheckFun()
            if (this.shopList.length == 0) {
                this.selectAllEle.checked = false
            }
            // 渲染结构
            this.gender()
        }
    }
    // 输入框输入商品数
    changeNumFun(e) {
        if (e.target.name == 'changeNum') {
            let id = e.target.parentNode.parentNode.id
            this.shopList.map((item) => {
                if (id == item.id) {
                    let val = e.target.value
                    if (val == '' || isNaN(val) || val < 1) {
                        val = 1
                    }
                    item.num = +val
                }
            })
            // 渲染结构
            this.gender()


        }
    }
    // 点击-
    reduceOneFun(e) {
        if (e.target.name == '-') {
            let id = e.target.parentNode.parentNode.id
            this.shopList.map((item) => {
                if (item.id == id) {
                    if (item.num > 1) {
                        item.num--
                    }
                }
            })
            // 重新渲染
            this.gender()

        }
    }
    // 点击+
    addOneFun(e) {
        if (e.target.name == '+') {
            let id = e.target.parentNode.parentNode.id
            this.shopList.map((item) => {
                if (item.id == id) {
                    item.num++
                }
            })
            // 重新渲染
            this.gender()

        }
    }
    // 点击商品的复选框，影响全选框
    ckboxsIsAllCheckFun() {
        let flag = true
        this.shopList.map((item) => {
            if (!item.isCheck) {
                flag = false
            }
        })

        this.selectAllEle.checked = flag

    }
    // 点击商品复选框，联动数据的isCheck
    ckboxsFun(e) {
        if (e.target.name == 'ckboxs') {
            let id = e.target.parentNode.parentNode.id
            this.shopList.map((item) => {
                if (id == item.id) {
                    item.isCheck = !item.isCheck
                }
            })

            // 渲染结构
            this.gender()
        }


    }
    // 全选
    selectAllFun(e) {

        this.shopList.map((item) => {
            item.isCheck = e.target.checked
        })

        // 重新渲染
        this.gender()

    }
    // 添加购物车
    addCartFun() {
        let title = this.titleEle.value
        let price = this.priceEle.value
        if (title == '' || price == '') {
            alert('请输入商品名及价格')
            return
        }
        let obj = {
            id: +new Date(),
            title: title,
            price: price,
            num: 1,
            isCheck: true
        }
        this.shopList.unshift(obj)

        document.getElementById('title').value = ''
        document.getElementById('price').value = ''

        // 重新渲染
        this.gender()
    }
    // 渲染结构
    gender() {
        let str = ''
        this.shopList.map((item) => {
            str += `
                <div class="tr" id="${item.id}">
                    <div>
                    <input type="checkbox" name="ckboxs"  value="${item.id}"  
                     ${item.isCheck ? 'checked' : ''} />
                    </div>
                    <div>${item.title}</div>
                    <div>${item.price}元</div>
                    <div>
                    <a href="javascript:;" name="-">-</a>
                    <input type="text" value="${item.num}" name='changeNum'/>
                    <a href="javascript:;" name="+">+</a>
                    </div>
                    <div><a href="javascript:;" name="del">删除</a></div>
                </div>
            `
        })
        this.goodsEle.innerHTML = str

        // 每次修改数据，重新渲染，可以把数据放在本地
        localStorage.setItem('shopList', JSON.stringify(this.shopList))
        // 每次渲染，都判断一下，是否要全选
        this.ckboxsIsAllCheckFun()
        // 重新统计商品数以及商品总价
        this.total()
    }

}

let shopList = [
    {
        id: 1,
        title: '鼠标',
        price: 100,
        num: 1,
        isCheck: true
    },
    {
        id: 2,
        title: '键盘',
        price: 200,
        num: 1,
        isCheck: false
    },
    {
        id: 3,
        title: '电脑',
        price: 10000,
        num: 1,
        isCheck: true
    }
]

new Cart(shopList)