const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

const dbConfig = {
  host: '192.168.213.70',
  user: 'dev01',
  password: 'MyPass@123456',
  database: 'test',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const pool = mysql.createPool(dbConfig);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/register', async (req, res) => {
  const { username, password, favorite } = req.body;
  if (!username || !password || !favorite) {
    return res.json({ success: false, message: '请填写所有必填字段。' });
  }
  try {
    const [existing] = await pool.query('SELECT user FROM log WHERE user = ?', [username]);
    if (existing.length > 0) {
      return res.json({ success: false, message: '该用户名已存在，请更换。' });
    }
    await pool.query('INSERT INTO log (user, password) VALUES (?, ?)', [username, password]);
    return res.json({ success: true, message: '账户创建成功。' });
  } catch (err) {
    return res.json({ success: false, message: '服务器错误：' + err.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({ success: false, message: '请输入用户名和密码。' });
  }
  try {
    const [rows] = await pool.query('SELECT user, password FROM log WHERE user = ?', [username]);
    if (rows.length === 0) {
      return res.json({ success: false, message: '账号不存在，请先注册。' });
    }
    if (rows[0].password !== password) {
      return res.json({ success: false, message: '密码错误，请重试。' });
    }
    return res.json({ success: true, message: '登录成功。' });
  } catch (err) {
    return res.json({ success: false, message: '服务器错误：' + err.message });
  }
});

app.post('/api/verify-identity', async (req, res) => {
  const { username, favorite } = req.body;
  if (!username || !favorite) {
    return res.json({ success: false, message: '请填写所有字段。' });
  }
  try {
    const [rows] = await pool.query('SELECT user FROM log WHERE user = ?', [username]);
    if (rows.length === 0) {
      return res.json({ success: false, message: '账号不存在。' });
    }
    return res.json({ success: true, message: '身份验证通过。' });
  } catch (err) {
    return res.json({ success: false, message: '服务器错误：' + err.message });
  }
});

app.post('/api/reset-password', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({ success: false, message: '请填写所有字段。' });
  }
  try {
    const [rows] = await pool.query('SELECT user FROM log WHERE user = ?', [username]);
    if (rows.length === 0) {
      return res.json({ success: false, message: '账号不存在。' });
    }
    await pool.query('UPDATE log SET password = ? WHERE user = ?', [password, username]);
    return res.json({ success: true, message: '密码已更新。' });
  } catch (err) {
    return res.json({ success: false, message: '服务器错误：' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`FARSHORE 后端服务运行在 http://localhost:${PORT}`);
});
