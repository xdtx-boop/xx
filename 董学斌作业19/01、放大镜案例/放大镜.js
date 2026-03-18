class Camera {
  a = document.querySelector(".camera");
  //外围框架
  b = document.querySelector(".bDiv");
  //大图
  c = document.querySelector(".zoom");
  //放大镜
  d = document.querySelector(".cameraImg");
  //小图

  constructor() {
    this.ab(this.a, this.d, this.c, this.b);
  }

  ab(e) {
    this.c.style.display = "block";
    this.b.style.display = "block";
    var maxX = this.c.offsetWidth;
    var maxY = this.c.offsetHeight;
    this.c.style.display = "none";
    let ax = e.offsetX;
    let aY = e.offsetY;
    console.log(maxX, maxY);
  }
}
new Camera();
