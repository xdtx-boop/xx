//分线程
var onmessage = function (e) {
  var num = e.data; //分线程接收到主线程发送的数据
  console.log("分线程接收到主线程发送的数据" + num);
  var res = fibonacci(num); //函数计算出结构
  postMessage(res); //分线程向主线程返回数据
  console.log("分线程向主线程返回数据" + res);
};
// 编程实现斐波那契（fibonacci）数列的计算   1 1 2 3 5 8 13····
function fibonacci(n) {
  if (n <= 2) {
    return (n = 1);
  } else {
    return (n = fibonacci(n - 1) + fibonacci(n - 2));
  }
}
