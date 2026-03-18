// convertToJson.js
const fs = require('fs');
const path = require('path');

// 1. 导入 JS 数据（注意：ESModule 需改写法，见下方备注）
const jsData = require('./1.js');
// 若源文件是 ESModule（export default），需用 import：
// import jsData from './src/data/sourceData.js' assert { type: 'json' };

// 2. 转换为 JSON 字符串（参数2：替换函数，参数3：缩进空格，便于阅读）
const jsonStr = JSON.stringify(jsData, (key, value) => {
  // 处理特殊类型：比如 Date 转字符串
  if (value instanceof Date) {
    return value.toISOString();
  }
  // 过滤 undefined/Symbol 等非法值
  if (typeof value === 'undefined' || typeof value === 'symbol') {
    return null;
  }
  return value;
}, 2); // 2 个空格缩进，可读性更好

// 3. 写入 JSON 文件
const jsonPath = path.resolve(__dirname, './server/db.json');
fs.writeFile(jsonPath, jsonStr, (err) => {
  if (err) {
    console.error('转换失败：', err);
  } else {
    console.log('JSON 文件生成成功：', jsonPath);
  }
});