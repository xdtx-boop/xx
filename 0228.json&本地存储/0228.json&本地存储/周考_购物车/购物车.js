window.onload = () => {
  const a = document.getElementById("1655771835688"),
    // 购物车商品栏
    // spl = document.querySelector(".cart"),
    as = document.getElementById("goods"),
    // 商品输入框
    sp = document.querySelectorAll(".ipt"),
    // 加入购物车
    jr = document.getElementById("addcart"),
    // 全选按钮
    qx = document.getElementById("selectAll"),
    // 单选按钮
    dx = document.querySelector("#goods>div>div>input"),
    shu = document.querySelector("[readonly]"),
    // 总价
    sc = document.querySelector(".cart>#goods>.tr>div:nth-child(5)>a"),
    zs = document.getElementById("count"),
    zj = document.getElementById("amount"),
    qk = document.getElementById("delall");
  const sl111 = a.querySelector("div:nth-child(4)>[name='+']");
  const sl222 = a.querySelector("div:nth-child(4)>[name='-']");
  const inputkkk = a.querySelector("div:nth-child(4)>input");
  let A, sjc, qh, cddd, slll, qwe, asdasdas;
  dx.className = "asdasd";
  const qiuhe1 = () => {
    qq = as.querySelectorAll(".tr");
    cddd = 0;
    slll = 0;
    for (let i = 0; i < qq.length; i++) {
      let cd = qq[i].querySelector("div:nth-child(3)");
      let sl1 = qq[i].querySelector("div:nth-child(4)>input");
      let cd1 = cd.textContent.split("");
      cd1.pop();
      cddd += Number(cd1.join("")) * sl1.value;
      slll += Number(sl1.value);
    }
    zj.textContent = cddd;
    zs.textContent = slll;
  };

  const shanchu = (e) => {
    const sc1 = e.target.parentElement.parentElement;
    sc1.remove();
    qiuhe1();
  };
  qx.addEventListener("click", () => {
    const qdx = document.querySelectorAll(".asdasd");
    if (qx.checked == true) {
      for (let i = 0; i < qdx.length; i++) {
        qdx[i].checked = true;
      }
    } else {
      for (let i = 0; i < qdx.length; i++) {
        qdx[i].checked = false;
      }
    }
  });
  dx.addEventListener("click", () => {
    const qdx = document.querySelectorAll(".asdasd");
    qwe = 0;
    for (let i = 0; i < qdx.length; i++) {
      if (qdx[i].checked == true) {
        qwe++;
      }
      asdasdas = i;
    }
    if (qwe == asdasdas + 1) {
      qx.checked = true;
    } else {
      qx.checked = false;
    }
  });
  qiuhe1();
  qk.addEventListener("click", () => {
    as.innerHTML = "";
    qiuhe1();
  });
  sl111.addEventListener("click", () => {
    inputkkk.value = Number(inputkkk.value) + 1;
    qiuhe1();
  });
  sl222.addEventListener("click", () => {
    if (Number(inputkkk.value != 1)) {
      inputkkk.value = Number(inputkkk.value) - 1;
      qiuhe1();
    }
  });
  sc.addEventListener("click", shanchu);
  jr.addEventListener("click", () => {
    if (sp[0].value != "" && Number.isFinite(Number(sp[1].value))) {
      sjc = Date.now();
      A = a.cloneNode(true);
      const xz = A.querySelector('[name="ckboxs"]');
      const spm = A.querySelector("div:nth-child(2)");
      const spjg = A.querySelector("div:nth-child(3)");
      const sl = A.querySelector("div:nth-child(4)>input");
      const sl11 = A.querySelector("div:nth-child(4)>[name='+']");
      const sl22 = A.querySelector("div:nth-child(4)>[name='-']");
      const sdl = A.querySelector("div:nth-child(5)>a");
      xz.id = "id" + sjc;
      xz.name = "name" + sjc;
      xz.value = "value" + sjc;

      spm.textContent = sp[0].value;
      spjg.textContent = sp[1].value + "元";
      sp[0].value = "";
      sp[1].value = "";
      A.id = sjc;
      sl.value = 1;
      as.appendChild(A);

      sdl.addEventListener("click", shanchu);
      sl11.addEventListener("click", () => {
        sl.value = Number(sl.value) + 1;
        qiuhe1();
      });
      sl22.addEventListener("click", () => {
        if (Number(sl.value) != 1) {
          sl.value = Number(sl.value) - 1;
          qiuhe1();
        }
      });
      xz.addEventListener("click", () => {
        const qdx = document.querySelectorAll(".asdasd");
        qwe = 0;
        for (let i = 0; i < qdx.length; i++) {
          if (qdx[i].checked == true) {
            qwe++;
          }
          asdasdas = i;
        }
        if (qwe == asdasdas + 1) {
          qx.checked = true;
        } else {
          qx.checked = false;
        }
      });
      qiuhe1();
    } else {
      alert("商品为空或价格不合法");
      sp[0].value = "";
      sp[1].value = "";
    }
  });
};
