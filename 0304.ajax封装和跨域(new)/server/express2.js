//1. 引入express
const express = require("express");

//2. 创建应用对象
const app = express();

//3. 创建路由规则
// request 是对请求报文的封装
// response 是对响应报文的封装
// /server 请求行的url有/server，就回执行对应函数
app.get("/server", (request, response) => {
    //设置响应头  设置允许跨域
    //Access-Control-Allow-Origin  响应头名字
    response.setHeader("Access-Control-Allow-Origin", "*");
    //设置响应体
    response.send("你好，ajax");
});

//可以接收任意类型的请求
app.post("/server", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    //响应头   所有类型的头信息都可以接受
    response.setHeader("Access-Control-Allow-Headers", "*");
    //设置响应体
    response.send("HELLO AJAX POST");
});

//JSON 响应
app.get("/json-server", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    //响应头
    response.setHeader("Access-Control-Allow-Headers", "*");

    //响应一个数据
    const data = {
        name: "bdqn",
    };
    //所以需将对象进行字符串转换
    // let str = JSON.stringify(data);
    //设置响应体，只能传递字符串，
    // response.send(str);
    response.send(data)
});

//针对 IE 缓存
app.get("/ie", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    //设置响应体
    response.send("HELLO IE - 6");
});

//延时响应
app.all("/delay", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    // 允许任何头类型，自带的还有自定义的
    response.setHeader("Access-Control-Allow-Headers", "*");
    // 添加定时器， 演示演示响应
    setTimeout(() => {
        //设置响应体
        response.send("延时响应");
    }, 3000);
});

//jQuery 服务
app.all("/jquery-server", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "*");
    // response.send('Hello jQuery AJAX');
    const data = { name: "bdqn" };
    response.send(JSON.stringify(data));
});

//axios 服务
app.all("/axios-server", (request, response) => {
    //设置响应头  设置允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "*");
    // response.send('Hello axios AJAX');
    const data = { name: "bdqn" };
    response.send(JSON.stringify(data));
});

//jsonp服务 -简单原理
app.all("/jsonp-server", (request, response) => {
    // 返回字符串，这个字符串，要写js能识别的语法，js引擎要对返回内容进行解析
    // response.send('console.log("hello jsonp")');
    // 返回数据处理函数
    const data = {
        name: "北大青鸟",
    };
    //将数据转化为字符串
    let str = JSON.stringify(data);
    //返回结果，.end()不用设置响应头，这个handle（），在页面中要提前定义
    response.end(`handle(${str})`);
});

//jsonp实践 用户名检测是否存在
app.all("/check-username", (request, response) => {
    // response.send('console.log("hello jsonp")');
    const data = {
        exist: 1,
        msg: "用户名已经存在",
    };
    //将数据转化为字符串
    let str = JSON.stringify(data);
    //返回结果
    response.end(`handle(${str})`);
});

//cors解决跨域
app.all("/cors-server", (request, response) => {
    //设置响应头，允许跨域
    response.setHeader("Access-Control-Allow-Origin", "*");
    // 允许自定义响应头
    response.setHeader("Access-Control-Allow-Headers", "*");
    //设置请求允许的方法
    response.setHeader("Access-Control-Allow-Method", "*");
    // response.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
    response.send("hello CORS");
});

//4. 监听端口启动服务
app.listen(8000, () => {
    console.log("服务已经启动, 8000 端口监听中....");
});
