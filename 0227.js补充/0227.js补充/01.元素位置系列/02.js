// 立即执行函数   传入window，document参数
(function flexible(window, document) {
    // 获取html根标签  我们是通过更改html根标签的大小来改变页面大小的
    var docEl = document.documentElement;
    // 获取物理像素比，window.devicePixelRatio获取当前的dpr值，如果没有就是1

    var dpr = window.devicePixelRatio || 1;

    // adjust body font size
    //设置body字体大小
    function setBodyFontSize() {
        // 如果页面中有body这个元素，就设置body的字体大小
        if (document.body) {
            document.body.style.fontSize = 12 * dpr + "px";
        } else {
            // 如果页面中没有body这个元素，则等着我们页面主要dom元素加载完后，设置页面字体大小
            document.addEventListener("DOMContentLoaded", setBodyFontSize);
        }
    }
    setBodyFontSize();

    // set 1rem = viewWidth / 10
    // 设置html元素的文字大小
    function setRemUnit() {
        // 将页面的大小平均划分为10等份，为整个页面的大小
        // 设置html根字体大小的变化
        var rem = docEl.clientWidth / 10;
        docEl.style.fontSize = rem + "px";
    }

    setRemUnit();

    // reset rem unit on page resize
    // 如果页面尺寸大小发生了变化，要重新设置rem大小
    window.addEventListener("resize", setRemUnit);
    // pageshow  是我们重新加载页面触发的事件
    window.addEventListener("pageshow", function (e) {
        //  如果是从缓存取过来的页面，也需要重新计算rem大小，为了兼容浏览器的
        if (e.persisted) {
            setRemUnit();
        }
    });

    // detect 0.5px supports
    // 有些移动端浏览器不支持0.5像素的写法， 通过一下代码，进行兼容
    if (dpr >= 2) {
        // 创建一个假的body元素，用于临时添加测试元素以检测某些样式效果
        var fakeBody = document.createElement("body");
        // 创建一个测试用的div元素
        var testElement = document.createElement("div");
        // 设置测试元素的边框样式，目的是检测在当前环境下边框的实际渲染高度
        testElement.style.border = ".5px solid transparent";
        // 将测试元素添加到假body中
        fakeBody.appendChild(testElement);
        // 将假body添加到文档的body元素中，以便在当前页面环境中渲染测试元素
        docEl.appendChild(fakeBody);

        // 检测测试元素的渲染高度是否为1，这可以用来判断设备的像素比或浏览器的渲染特性
        if (testElement.offsetHeight === 1) {
            // 如果测试元素的高度为1，表明可能存在高像素比屏幕或其他渲染特性
            // 在这种情况下，为docEl添加类名"hairlines"，以便通过CSS提供更合适的样式
            docEl.classList.add("hairlines");
        }

        // 清理测试元素，移除假body，以避免对页面其他部分造成潜在影响
        docEl.removeChild(fakeBody);
    }
})(window, document);
