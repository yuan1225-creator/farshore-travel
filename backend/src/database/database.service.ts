import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface LogRow {
  id: number;
  user: string;
  password: string;
  favorite: string | null;
  created_at: string;
}

@Injectable()
export class DatabaseService {
  private readonly logger = new Logger('Database');
  private readonly dataDir: string;
  private readonly file: string;
  private rows: LogRow[] = [];

  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.file = path.join(this.dataDir, 'users.json');
    try {
      fs.mkdirSync(this.dataDir, { recursive: true });
      fs.mkdirSync(path.join(process.cwd(), 'storage'), { recursive: true });
      if (fs.existsSync(this.file)) {
        this.rows = JSON.parse(fs.readFileSync(this.file, 'utf-8'));
      } else {
        this.rows = [];
        this.persist();
      }
      this.logger.log('本地文件数据库已就绪: ' + this.file);
      this.logger.log('本地文件存储目录已就绪: ' + path.join(process.cwd(), 'storage'));
    } catch (e) {
      this.logger.error('初始化本地数据库失败: ' + (e as Error).message);
    }
  }

  private persist(): void {
    fs.writeFileSync(this.file, JSON.stringify(this.rows, null, 2), 'utf-8');
  }

  findByUser(user: string): LogRow | undefined {
    return this.rows.find((r) => r.user === user);
  }

  createUser(user: string, password: string, favorite: string): LogRow {
    const nextId = this.rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
    const row: LogRow = { id: nextId, user, password, favorite, created_at: new Date().toISOString() };
    this.rows.push(row);
    this.persist();
    return row;
  }

  updatePassword(user: string, password: string): void {
    const row = this.findByUser(user);
    if (row) {
      row.password = password;
      this.persist();
    }
  }
}
