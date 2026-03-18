//1. 引入express
const express = require("express");

//2. 创建应用对象
const app = express();

//3. 创建路由规则
// request 是对请求报文的封装
// response 是对响应报文的封装
app.all("/jsonp", (request, response) => {''
    //设置响应头，允许跨域
    // response.setHeader("Access-Control-Allow-Origin", "*");
    // 数据
    let data = 'HELLO EXPRESS'
    //设置响应
    response.end(`handlerData('${data}')`);
});

//4. 监听端口启动服务
app.listen(8000, () => {
    console.log("服务已经启动, 8000 端口监听中....");
});