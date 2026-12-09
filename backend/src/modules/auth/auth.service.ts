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
    if (!username || !password || !favorite) return { success: false, message: '请填写所有必填字段。' };
    if (this.db.findByUser(username)) return { success: false, message: '该用户名已存在，请更换。' };
    this.db.createUser(username, password, favorite);
    return { success: true, message: '账户创建成功。' };
  }

  async login(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const password = body?.password;
    if (!username || !password) return { success: false, message: '请输入用户名和密码。' };
    const row = this.db.findByUser(username);
    if (!row) return { success: false, message: '账号不存在，请先注册。' };
    if (row.password !== password) return { success: false, message: '密码错误，请重试。' };
    return { success: true, message: '登录成功。' };
  }

  async verifyIdentity(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const favorite = (body?.favorite ?? '').toString().trim();
    if (!username || !favorite) return { success: false, message: '请填写所有字段。' };
    const row = this.db.findByUser(username);
    if (!row) return { success: false, message: '账号不存在。' };
    if (row.favorite !== favorite) return { success: false, message: '最爱的人验证失败。' };
    return { success: true, message: '身份验证通过。' };
  }

  async resetPassword(body: any): Promise<ApiResult> {
    const username = (body?.username ?? '').toString().trim();
    const password = body?.password;
    if (!username || !password) return { success: false, message: '请填写所有字段。' };
    const row = this.db.findByUser(username);
    if (!row) return { success: false, message: '账号不存在。' };
    this.db.updatePassword(username, password);
    return { success: true, message: '密码已更新。' };
  }
}
