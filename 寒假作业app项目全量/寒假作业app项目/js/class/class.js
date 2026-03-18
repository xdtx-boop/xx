
export class Class {
    constructor() {
        this.init()
        this.getData()
        this.addEvent()

    }
    init() {
        this.asideEle = document.querySelector('main aside ol')
        this.contentCla = document.querySelector('.content')
        this.olEle = document.querySelector('aside>ol')
        this.headerEle = document.querySelector('header')
        this.cotntentLisEle = null
    }
    addEvent() {
        this.olEle.addEventListener('click', this.olEleClickFun.bind(this))
        window.addEventListener('scroll', this.windowScrollFun)
        window.addEventListener('scrollend', () => {
            window.removeEventListener('scroll', this.windowScrollFun)
            window.addEventListener('scroll', this.windowScrollFun)
        });

    }
    windowScrollFun = (e) => {
        // console.log(document.documentElement.scrollTop)
        this.cotntentLisEle.forEach((item, index) => {
            if (document.documentElement.scrollTop + this.headerEle.offsetHeight >= item.offsetTop) {
                this.asideLis.forEach(item => item.classList.remove('li'))
                this.asideLis[index].classList.add('li')
            }
        })
    }
    olEleClickFun(e) {
        window.removeEventListener('scroll', this.windowScrollFun)
        Array.from(e.target.parentElement.children).forEach(item => item.classList.remove('li'))
        e.target.classList.add('li')
        window.scrollTo({
            top: this.cotntentLisEle[e.target.id].offsetTop - this.headerEle.offsetHeight,
            left: 0,
            behavior: 'smooth' // 可选 'auto' 或 'smooth'
        });
    }
    async getData() {
        let res = await axios.get("http://localhost:3000/navList")
        let asidetext = ''
        let context = ''
        res.data.map((item, index) => {
            asidetext += `
              <li id=${index} ${index == 0 ? 'class="li"' : ''}>${item.title}</li>
            `
            if (item.bannerImage) {
                let str = ''
                item.items.map(item => {
                    str += `
                   <li>
                        <div><img src="${item.src}" alt=""></div>
                        <span>${item.title}</span>
                    </li>
                    `
                })
                context += `
            <li>
                <div><img src="${item.bannerImage.src}" alt=""></div>
                <h2>${item.title}</h2>
                <ol class="shoplist">
                    ${str}
                </ol>
            </li>
                `
            }
        })
        this.asideEle.innerHTML = asidetext
        this.contentCla.innerHTML = context
        this.cotntentLisEle = document.querySelectorAll('.content>li')
        this.asideLis = document.querySelectorAll('aside>ol>li')
    }
}