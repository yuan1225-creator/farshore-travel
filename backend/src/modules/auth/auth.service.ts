import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

export interface ApiResult {
  success: boolean;
  message: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}

  async register(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const password = body?.password;
    const favorite = (body?.favorite ?? '').toString().trim();
    if (!username || !password || !favorite) {
      return { success: false, message: '请填写所有必填字段。' };
    }
    try {
      const existing = await this.db.query<any[]>('SELECT user FROM log WHERE user = ?', [username]);
      if (existing.length > 0) return { success: false, message: '该用户名已存在，请更换。' };
      await this.db.query('INSERT INTO log (user, password, favorite) VALUES (?, ?, ?)', [username, password, favorite]);
      return { success: true, message: '账户创建成功。' };
    } catch (err) {
      return { success: false, message: '服务器错误：' + (err as Error).message };
    }
  }

  async login(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const password = body?.password;
    if (!username || !password) return { success: false, message: '请输入用户名和密码。' };
    try {
      const rows = await this.db.query<any[]>('SELECT user, password FROM log WHERE user = ?', [username]);
      if (rows.length === 0) return { success: false, message: '账号不存在，请先注册。' };
      if (rows[0].password !== password) return { success: false, message: '密码错误，请重试。' };
      return { success: true, message: '登录成功。' };
    } catch (err) {
      return { success: false, message: '服务器错误：' + (err as Error).message };
    }
  }

  async verifyIdentity(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const favorite = (body?.favorite ?? '').toString().trim();
    if (!username || !favorite) return { success: false, message: '请填写所有字段。' };
    try {
      const rows = await this.db.query<any[]>('SELECT user, favorite FROM log WHERE user = ?', [username]);
      if (rows.length === 0) return { success: false, message: '账号不存在。' };
      if (rows[0].favorite !== favorite) return { success: false, message: '最爱的人验证失败。' };
      return { success: true, message: '身份验证通过。' };
    } catch (err) {
      return { success: false, message: '服务器错误：' + (err as Error).message };
    }
  }

  async resetPassword(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const password = body?.password;
    if (!username || !password) return { success: false, message: '请填写所有字段。' };
    try {
      const rows = await this.db.query<any[]>('SELECT user FROM log WHERE user = ?', [username]);
      if (rows.length === 0) return { success: false, message: '账号不存在。' };
      await this.db.query('UPDATE log SET password = ? WHERE user = ?', [password, username]);
      return { success: true, message: '密码已更新。' };
    } catch (err) {
      return { success: false, message: '服务器错误：' + (err as Error).message };
    }
  }
}
