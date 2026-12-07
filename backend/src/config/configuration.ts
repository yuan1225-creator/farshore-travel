export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  database: {
    host: process.env.DB_HOST ?? '',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USERNAME ?? '',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? '',
  },
  jwt: {
    secret: process.env.JWT_SECRET ?? '',
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  },
  obs: {
    endpoint: process.env.OBS_ENDPOINT ?? '',
    region: process.env.OBS_REGION ?? '',
    bucket: process.env.OBS_BUCKET ?? '',
    accessKeyId: process.env.OBS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.OBS_SECRET_ACCESS_KEY ?? '',
    cdnBaseUrl: process.env.OBS_CDN_BASE_URL ?? '',
  },
});
