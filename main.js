const { app, BrowserWindow } = require('electron');
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const DB_HOST = 'pxzero-tnvs1jesrzei6921q0g.polarmysql.rds.aliyuncs.com';
const DB_PORT = 3306;
const DB_USER = 'pxz_8edcf55f';
const DB_PASS = 'ETK3zsS3-N+AY6abLxx9';
const DB_NAME = 'farshore';

const initConfig = {
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASS,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const dbConfig = {
  ...initConfig,
  database: DB_NAME,
};

let pool;
let mainWindow;
let server;

async function initDatabase() {
  const conn = await mysql.createConnection(initConfig);
  await conn.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
  await conn.query(`USE ${DB_NAME}`);
  await conn.query(`CREATE TABLE IF NOT EXISTS log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user VARCHAR(60) NOT NULL UNIQUE,
    password VARCHAR(30) NOT NULL,
    favorite VARCHAR(60) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`);
  await conn.end();
  console.log(`数据库 ${DB_NAME} 和表 log 已就绪`);
  pool = mysql.createPool(dbConfig);
}

function startServer() {
  const expressApp = express();
  expressApp.use(cors());
  expressApp.use(express.json());

  expressApp.post('/api/register', async (req, res) => {
    const { username, password, favorite } = req.body;
    if (!username || !password || !favorite) {
      return res.json({ success: false, message: '请填写所有必填字段。' });
    }
    try {
      const [existing] = await pool.query('SELECT user FROM log WHERE user = ?', [username]);
      if (existing.length > 0) {
        return res.json({ success: false, message: '该用户名已存在，请更换。' });
      }
      await pool.query('INSERT INTO log (user, password, favorite) VALUES (?, ?, ?)', [username, password, favorite]);
      return res.json({ success: true, message: '账户创建成功。' });
    } catch (err) {
      return res.json({ success: false, message: '服务器错误：' + err.message });
    }
  });

  expressApp.post('/api/login', async (req, res) => {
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

  expressApp.post('/api/verify-identity', async (req, res) => {
    const { username, favorite } = req.body;
    if (!username || !favorite) {
      return res.json({ success: false, message: '请填写所有字段。' });
    }
    try {
      const [rows] = await pool.query('SELECT user, favorite FROM log WHERE user = ?', [username]);
      if (rows.length === 0) {
        return res.json({ success: false, message: '账号不存在。' });
      }
      if (rows[0].favorite !== favorite) {
        return res.json({ success: false, message: '最爱的人验证失败。' });
      }
      return res.json({ success: true, message: '身份验证通过。' });
    } catch (err) {
      return res.json({ success: false, message: '服务器错误：' + err.message });
    }
  });

  expressApp.post('/api/reset-password', async (req, res) => {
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

  return new Promise((resolve) => {
    server = expressApp.listen(3000, () => {
      console.log('后端服务运行在 http://localhost:3000');
      resolve();
    });
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'FARSHORE 远岸 — 旅行手账',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  try {
    await initDatabase();
    await startServer();
    createWindow();
  } catch (err) {
    console.error('启动失败：', err.message);
    const { dialog } = require('electron');
    dialog.showErrorBox('启动失败', '无法连接数据库：' + err.message + '\n请检查网络连接和数据库配置。');
    app.quit();
  }
});

app.on('window-all-closed', () => {
  if (server) server.close();
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (mainWindow === null) createWindow();
});
