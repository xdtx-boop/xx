class Camera {
    // 静态属性
    cameraEle = document.querySelector('.camera')
    smallImgEle = document.querySelector('.cameraImg')
    zoomELe = document.querySelector('.zoom')
    bDivEle = document.querySelector('.bDiv')
    // 初始化放大镜移动距离
    left = 0
    top = 0
    // 动态构造函数
    constructor() {
        this.addEvent()

    }
    // 方法
    addEvent() {
        this.cameraEle.addEventListener('mouseenter', this.overSmallImgFun.bind(this))
        this.cameraEle.addEventListener('mouseleave', this.leaveSmallImgFun.bind(this))
        this.cameraEle.addEventListener('mousemove', this.zoomMoveFun.bind(this))
        this.cameraEle.addEventListener('mousemove', this.bImgMoveFun.bind(this))
    }
    // 鼠标移入小图
    overSmallImgFun() {
        this.zoomELe.style.display = 'block'
        this.bDivEle.style.display = 'block'
    }
    leaveSmallImgFun() {
        this.zoomELe.style.display = 'none'
        this.bDivEle.style.display = 'none'
        
    }
    // 放大镜跟着鼠标移动
    zoomMoveFun(e) {
        // 直接赋值，会有闪现的问题
        // this.zoomELe.style.left = e.offsetX + 'px'
        // this.zoomELe.style.top = e.offsetY + 'px'
        // 鼠标相对当前文档的坐标
        let x = e.pageX
        let y = e.pageY
        // camera距离页面左侧以及上侧的距离
        let offsetLeft = this.cameraEle.offsetLeft
        let offsetTop = this.cameraEle.offsetTop
        // 拿到放大镜大小
        let zoomWidth = this.zoomELe.offsetWidth
        let zoomHeight = this.zoomELe.offsetHeight
        // 最终求出鼠标在当前元素的坐标
        this.left = (x - offsetLeft - zoomWidth / 2)
        this.top = (y - offsetTop - zoomHeight / 2)
        // 限制left/top的范围
        if (this.left < 0) {
            this.left = 0
        }
        if (this.left > 200) {
            this.left = 200
        }
        this.top = this.top < 0 ? 0 : this.top
        this.top = this.top > 200 ? 200 : this.top

        // 赋值
        this.zoomELe.style.left = this.left + 'px'
        this.zoomELe.style.top = this.top + 'px'
    }
    // 放大镜移动，大图按比例反方向移动
    bImgMoveFun() {
        // 放大镜移动距离/放大镜最大移动距离=大图移动距离/大图最大移动距离
        let bImgEle = document.querySelector('.bImg')
        let bMoveLeft = bImgEle.offsetWidth - this.bDivEle.offsetWidth
        let bMoveTop = bImgEle.offsetHeight - this.bDivEle.offsetHeight
        // 计算大图的移动距离
        let bLeft = (this.left / 200) * bMoveLeft
        let bTop = (this.top / 200) * bMoveTop
        // 赋值
        bImgEle.style.left = -bLeft + 'px'
        bImgEle.style.top = -bTop + 'px'
    }
}
new Camera()