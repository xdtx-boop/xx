// convertToJson.js
import fs from 'fs/promises'; // 使用 promise 版本更现代
import path from 'path';
import { fileURLToPath } from 'url';

// 解决 ESModule 中 __dirname 不存在的问题
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. 导入 ESModule 格式的 JS 数据文件（移除错误的 assert 断言）
import jsData from './2_es6.js';

// 2. 转换为 JSON 字符串并处理特殊类型
const jsonStr = JSON.stringify(jsData, (key, value) => {
  // 处理 Date 类型
  if (value instanceof Date) {
    return value.toISOString();
  }
  // 过滤 undefined/Symbol 等 JSON 不支持的类型
  if (typeof value === 'undefined' || typeof value === 'symbol') {
    return null;
  }
  return value;
}, 2); // 2个空格缩进，提升可读性

// 3. 写入 JSON 文件（使用 promise 版本，避免回调地狱）
const jsonPath = path.resolve(__dirname, './targetData.json');
try {
  await fs.writeFile(jsonPath, jsonStr, 'utf8');
  console.log('JSON 文件生成成功：', jsonPath);
} catch (err) {
  console.error('转换失败：', err);
}