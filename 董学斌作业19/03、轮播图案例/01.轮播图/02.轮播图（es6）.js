/* 
功能需求：
- 鼠标经过轮播图模块，左右按钮显示，离开隐藏左右按钮
- 点击右侧按钮一次，图片往左播放一张，以此类推，左侧按钮同理
- 图片播放的同时，下面的小圆圈模块跟随一起变化
- 点击小圆圈，可以播放相应图片
- 鼠标不经过轮播图，轮播图也会自动播放图片
- 鼠标经过，轮播图模块，自动播放停止
*/
window.onload = function () {
  const ul1 = document.querySelector(".imgList");
  const anniu = document.querySelectorAll(".dot>a");
  const zuo1 = document.querySelector(".prev");
  const you1 = document.querySelector(".next");
  const kuang = document.getElementById("outer");
  var hi;
  var a = 0;
  const zuo = () => {
    if (a == 0) {
      a = -300;
      ul1.style.left = `${a}%`;
    } else {
      a += 100;
      ul1.style.left = `${a}%`;
    }
  };
  const you = () => {
    if (a == -300) {
      a = 0;
      ul1.style.left = `${a}%`;
    } else {
      a -= 100;
      ul1.style.left = `${a}%`;
    }
  };
  for (let b = 0; b < 4; b++) {
    anniu[b].addEventListener("click", () => {
      ul1.style.left = `${b * -100}%`;
      a = b * -100;
    });
  }
  zuo1.addEventListener("click", zuo);
  you1.addEventListener("click", you);
  const asd = () => {
    hi = setInterval(() => {
      you();
    }, 1000);
  };
  asd();
  kuang.addEventListener("mousemove", () => {
    clearInterval(hi);
    zuo1.style.display = "block";
    you1.style.display = "block";
  });
  kuang.addEventListener("mouseleave", () => {
    asd();
    zuo1.style.display = "none";
    you1.style.display = "none";
  });
};
