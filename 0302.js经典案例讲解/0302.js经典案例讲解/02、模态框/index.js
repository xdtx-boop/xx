let that
class ModalBox {
    // 静态属性
    h1Ele = document.querySelector('h1')
    modalBoxEle = document.querySelector('.modal-box')
    bgEle = document.querySelector('.bg')
    closeBtnEle = document.querySelector('.modal-box>button')
    titleEle = document.querySelector('.title')

    // 初始构造函数
    constructor() {
        that = this
        this.addEvent()
    }


    // 方法
    addEvent() {
        this.h1Ele.addEventListener('click', this.h1EleFun.bind(this))
        this.closeBtnEle.addEventListener('click', this.closeBtnFun.bind(this))
        this.titleEle.addEventListener('mousedown', this.titleFun.bind(this))
    }
    // 点击h1
    h1EleFun() {
        this.modalBoxEle.style.display = 'block'
        this.bgEle.style.display = 'block'

    }
    // 点击关闭按钮
    closeBtnFun() {
        this.modalBoxEle.style.display = 'none'
        this.bgEle.style.display = 'none'

    }
    // 移动模态框事件
    titleFun(e) {
        // 拿到鼠标点击时，在当前模态框的坐标
        let x = e.offsetX
        let y = e.offsetY

        // 鼠标移动事件
        document.addEventListener('mousemove', boxMoveFun)

        function boxMoveFun(e) {
            // 拿到模态框left偏移量，top偏移量
            let left = e.pageX - x
            let top = e.pageY - y

            that.modalBoxEle.style.left = left + 'px'
            that.modalBoxEle.style.top = top + 'px'
            // that.modalBoxEle.style.margin = 0 + 'px'
            that.modalBoxEle.style.transform = 'translate(0%, 0%)'
        }

        // 鼠标松开，移除鼠标移动事件
        document.addEventListener("mouseup", upFun);

        function upFun() {
            document.removeEventListener("mousemove", boxMoveFun);
        }

    }




}
const m = new ModalBox()
// console.log(m);
