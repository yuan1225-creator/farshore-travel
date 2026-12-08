import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import * as mysql from 'mysql2/promise';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly logger = new Logger('Database');
  private readonly pool: mysql.Pool;

  constructor() {
    const host = process.env.DB_HOST || 'pxzero-tnvs1jesrzei6921q0g.polarmysql.rds.aliyuncs.com';
    const port = Number(process.env.DB_PORT || 3306);
    const user = process.env.DB_USERNAME || 'pxz_8edcf55f';
    const password = process.env.DB_PASSWORD || 'ETK3zsS3-N+AY6abLxx9';
    const database = process.env.DB_DATABASE || 'farshore';
    this.pool = mysql.createPool({
      host, port, user, password, database,
      waitForConnections: true, connectionLimit: 10, queueLimit: 0,
    });
    this.logger.log(`MySQL 连接池已创建: ${host}:${port}/${database}`);
  }

  async query<T = any>(sql: string, params?: any[]): Promise<T> {
    const [rows] = await this.pool.query(sql, params);
    return rows as T;
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
