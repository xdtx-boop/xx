class Swiper {
    // 实例（固定）属性
    imgListData = [
        './img/1.jpg', './img/2.jpg', './img/3.jpg', './img/4.jpg', './img/5.jpg',
    ]
    imgListEle = document.querySelector('.imgList')
    dotEle = document.querySelector('.dot')
    aItems = this.dotEle.children
    outerEle = document.getElementById('outer')
    prevEle = document.querySelector('.prev')
    nextEle = document.querySelector('.next')
    // 初始化一个当前图片的标识器
    currentImgIndex = 0
    // 初始化一个定时器标识
    timer = 0

    // 初始构造函数
    constructor() {
        this.genderImg()
        this.genderDot()
        // 初始化第一个导航点是橘色
        this.aItems[0].style.backgroundColor = 'orange'
        // 无缝连接第二步：在渲染完导航点后，新增图片
        this.addImg()
        this.addEvent()
        // 初始化自动轮播
        this.autoplayFun()
    }

    // 方法
    addEvent() {
        this.outerEle.addEventListener('mouseover', this.overFun.bind(this))
        this.outerEle.addEventListener('mouseout', this.outFun.bind(this))
        this.dotEle.addEventListener('click', this.changeDotBg.bind(this))
        this.dotEle.addEventListener('click', this.changeImgByDot.bind(this))
        this.nextEle.addEventListener('click', this.nextFun.bind(this))
        this.prevEle.addEventListener('click', this.prevFun.bind(this))
        this.outerEle.addEventListener('mouseover', this.stopAutoFun.bind(this))
        this.outerEle.addEventListener('mouseout', this.autoplayFun.bind(this))

    }
    // 实现无缝衔接，第一步：多增加一张图片
    addImg() {
        this.imgListData.push('./img/1.jpg')
        this.genderImg()
    }


    // 停止自动轮播
    stopAutoFun() {
        clearInterval(this.timer)
    }
    // 自动轮播
    autoplayFun() {
        this.timer = setInterval(() => {
            this.nextFun()
        }, 1000)
    }

    // 点击上一张时，导航点随着变色
    changeDotBgByImg() {
        let index = 0
        for (let i = 0; i < this.aItems.length; i++) {
            this.aItems[i].style.backgroundColor = '#999'
        }
        // 无缝连接第四步：将最后一张新增的图片对应到第一个导航点
        if (this.currentImgIndex == this.imgListData.length - 1) {
            index = 0
        } else {
            index = this.currentImgIndex
        }
        this.aItems[index].style.backgroundColor = 'orange'
    }

    // 点击上一张
    prevFun() {
        // 动态获取图片的大小
        let imgWidth = document.querySelector('.imgList img').offsetWidth

        if (this.currentImgIndex == 0) {

            this.currentImgIndex = this.imgListData.length - 1
            // 无缝连接第三步：当你第一张时，我刹那间将imgListEle显示最后一张
            this.imgListEle.style.left = -imgWidth * this.currentImgIndex + 'px'
        }
        this.currentImgIndex--
        // 根据索引移动对应的距离
        animation(this.imgListEle, -imgWidth * this.currentImgIndex)
        // 切换导航点的颜色
        this.changeDotBgByImg()
    }
    // 点击下一张
    nextFun() {
        if (this.currentImgIndex == this.imgListData.length - 1) {
            this.currentImgIndex = 0
            // 无缝连接第三步：当你最后一张时，我刹那间将imgListEle显示第一张
            this.imgListEle.style.left = 0
        }

        this.currentImgIndex++

        // 动态获取图片的大小
        let imgWidth = document.querySelector('.imgList img').offsetWidth
        // 根据索引移动对应的距离
        animation(this.imgListEle, -imgWidth * this.currentImgIndex)
        // 切换导航点的颜色
        this.changeDotBgByImg()
    }
    // 点击导航点移动图片
    changeImgByDot(e) {
        if (e.target.nodeName == 'A') {
            // 拿到点击的那个导航点的索引
            let index = e.target.dataset.index
            // 动态获取图片的大小
            let imgWidth = document.querySelector('.imgList img').offsetWidth
            // 根据索引移动对应的距离
            animation(this.imgListEle, -imgWidth * index)

            // 点击导航的索引 赋值给 currentImgIndex，后期点击上下一张时，
            // 就能在最新的值基础上进行计算了
            this.currentImgIndex = index
        }
    }
    // 点击导航点切换变色
    changeDotBg(e) {
        if (e.target.nodeName == 'A') {
            for (let i = 0; i < this.aItems.length; i++) {
                this.aItems[i].style.backgroundColor = '#999'
            }
            e.target.style.backgroundColor = 'orange'
        }
    }
    // 鼠标移出轮播图
    outFun() {
        this.prevEle.style.display = 'none'
        this.nextEle.style.display = 'none'

    }
    // 鼠标移入轮播图
    overFun() {
        this.prevEle.style.display = 'block'
        this.nextEle.style.display = 'block'

    }
    // 渲染图片
    genderImg() {
        let str = ''
        this.imgListData.map((item) => {
            str += `
            <li>
                <a href="#"><img src="${item}" alt="" class="imgItem"/></a>
            </li>
            `
        })
        this.imgListEle.innerHTML = str

        // setTimeout(() => {
        //     // todo: 设置ul的宽度
        //     let imgWidth = document.querySelector('.imgList img').offsetWidth
        //     console.log(imgWidth, '111');

        // })

    }
    // 渲染导航点
    genderDot() {
        let str = ''
        this.imgListData.map((item, index) => {
            str += ` <a href="#" data-index='${index}'></a>`
        })
        this.dotEle.innerHTML = str
    }


}
new Swiper()
