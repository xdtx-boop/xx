export class Swiper {
    constructor(imgList) {
        this.imgList = imgList
        this.imgList.push(this.imgList[0])
        this.init()
        this.addEvent()
        this.imgRender()
        this.dotRender()
        this.setTimer()
    }
    init() {
        this.swiperEle = document.querySelector('.swiper')
        this.imgListEle = document.querySelector('.imgList')
        this.dotEle = document.querySelector('.dot')
        this.imgEle = null
        this.currentIndex = 0
    }
    addEvent() {
        this.dotEle.addEventListener('click', this.dotEleClickFun.bind(this))
        this.imgListEle.addEventListener('mousedown', this.imgListEleMouseDownFun.bind(this))
        this.imgListEle.addEventListener('mouseup', this.imgListEleMouseUpFun.bind(this))
    }
    imgListEleMouseUpFun(e) {
        console.log(e)
    }
    imgListEleMouseDownFun(e) {
        console.log(e)
    }


    dotEleClickFun(e) {
        if (this.currentIndex == this.imgList.length - 1) {
            this.currentIndex = 0
            this.imgListEle.style.left = 0 + "px"
        }
        this.currentIndex = e.target.dataset.index
        this.dotChange()
    }

    dotChange() {
        // 重置定时器
        clearInterval(this.timer)
        this.setTimer()

        this.dotRender()
        this.imgMove()
    }
    imgRender() {
        let str = ''
        this.imgList.map(item => {
            str = str + `
            <img src="${item}" alt="">
            `
        })
        this.imgListEle.innerHTML = str
        this.imgEle = document.querySelector('.imgList>img')
        this.imgEleWidth = this.imgEle.offsetWidth
        this.swiperEle.style.height = this.imgEle.offsetHeight + 'px'
    }
    dotRender() {
        let str = ''
        this.imgList.map((item, index) => {
            if (index < this.imgList.length - 1) {
                str = str + `
            <li data-index="${index}" style="background:${index == this.currentIndex || this.currentIndex == this.imgList.length - 1 && index == 0 ? 'orange' : 'white'}"></li>
            `
            }
        })
        this.dotEle.innerHTML = str
    }

    animation(obj, target, callback) {
        clearInterval(obj.timer);
        obj.timer = setInterval(function () {
            var step = (target - obj.offsetLeft) / 10;
            step = step > 0 ? Math.ceil(step) : Math.floor(step);
            if (obj.offsetLeft == target) {
                clearInterval(obj.timer);
                // if (callback) {
                //   callback();
                // }
                callback && callback();
            } else {
                obj.style.left = obj.offsetLeft + step + "px";
            }
        }, 15);
    }
    imgMove() {
        this.animation(this.imgListEle, -(this.currentIndex * this.imgEleWidth))
    }
    //上一张
    pre() {
        if (this.currentIndex == 0) {
            this.currentIndex = this.imgList.length - 1
            this.imgListEle.style.left = -(this.imgList.length - 1) * this.imgEleWidth + 'px'
        }
        this.currentIndex--
        this.dotChange()
    }
    //下一张
    next() {
        if (this.currentIndex == this.imgList.length - 1) {
            this.currentIndex = 0
            this.imgListEle.style.left = 0 + "px"
        }
        this.currentIndex++
        this.dotChange()
    }
    //添加计时器
    setTimer() {
        this.timer = setInterval(() => {
            this.next()
        }, 2000)
    }
}