# 前端 ↔ 后端接口对照（xiangmo-guide-api）

本前端按你仓库 `backend/` 的 **NestJS 10 + Swagger + mysql2** 结构生成了一薄层 API 客户端：`api.js`。
后端路由若与下面的默认约定不同，**只改 `api.js` 顶部的 `ENDPOINTS` 一处**即可，其余代码不动。

## 已知后端结构（来自仓库）

```
backend/
  src/
    app.module.ts
    main.ts
    common/  config/  database/  health/  modules/
  nest-cli.json  tsconfig*.json  Dockerfile  docker-compose.yml  .env.example
  package.json   @nestjs/{common,core,config,platform-express,swagger}, mysql2, class-validator
```

> 因为 GitHub 匿名 API 触发了限流（403），暂时没读到 `modules/` 下的具体 controller。
> 拿到下面任一种信息，我就能把 `ENDPOINTS` 精确对齐：
> - 本地起后端后打开 Swagger：`GET http://localhost:3000/api-docs-json`
> - 或把 `backend/src/modules/**/*.controller.ts` 发我

## 前端调用 → 默认后端路径

| 前端方法 | 方法 | 默认路径 | 说明 |
|---|---|---|---|
| `XiangmoAPI.health()` | GET | `/health` | 健康检查 |
| `sites()` | GET | `/api/sites` | 景区列表（可按 province 过滤） |
| `site(slug)` | GET | `/api/sites/:slug` | 景区详情 |
| `pois(q)` | GET | `/api/pois` | 讲解点（siteId / lng / lat / radius / category） |
| `poi(id)` | GET | `/api/pois/:id` | 讲解点详情 |
| `routes(q)` | GET | `/api/routes` | 主题路线 |
| `route(id)` | GET | `/api/routes/:id` | 路线详情 |
| `recognize(formData)` | POST | `/api/recognize` | multipart 图片识别 |
| `orders()` | GET | `/api/orders` | 订单列表 |
| `createOrder(payload)` | POST | `/api/orders` | 下单 / 认养 |
| `updateOrder(id,status)` | PATCH | `/api/orders/:id/status` | 接单 / 发货 / 完成 |
| `adoptions()` | GET | `/api/adoptions` | 认养履约列表 |
| `adoptionAction(id,action)` | POST | `/api/adoptions/:id/:action` | remind / reschedule / complete |
| `posts()` | GET | `/api/social/posts` | 说说列表 |
| `createPost(payload)` | POST | `/api/social/posts` | 发布说说 |
| `footprints()` | GET | `/api/me/footprints` | 足迹（匿名设备头 X-Device-Id） |

## 启用方式

在 `index.html` 的 `<script src="./api.js">` 之前，或任意脚本里设置：

```html
<script>window.XIANGMO_API_BASE = 'http://localhost:3000'</script>
```

生产环境改成你的域名，例如 `https://api.example.com`。
未设置或后端不可用时，页面自动回退到本地示例数据，不会白屏。

## 响应兼容

- 支持统一包装 `{ code: 0, data: T }`，自动取 `data`；
- 也支持裸 JSON（如直接返回数组）；
- `code !== 0` 或 HTTP 非 2xx 时抛出错误，前端显示错误态。

## 鉴权

后端若启用 JWT，登录后调用：

```js
XiangmoAPI.setToken('<jwt>')
```

之后所有请求自动带上 `Authorization: Bearer <jwt>`（token 存本机 localStorage，键 `xm.token`）。

匿名接口（讲解、识别、说说）不需要 token；`/api/me/*` 与订单接口若要求登录，请先接你的 `/auth/login`。

## CORS

后端 `main.ts` 若未开 CORS，前端跨域会被拦。NestJS 里加：

```ts
app.enableCors({ origin: ['https://yuan1225-creator.github.io', 'http://localhost:4200'] })
```

## 下一步

把 Swagger JSON（`/api-docs-json`）或 controller 源码给我，我会：
1. 用真实路径替换 `ENDPOINTS`；
2. 按 DTO 字段做字段映射（如 `tagline ↔ tag`、`point.{x,y}`）；
3. 把 `app.js` 里仍有 mock 的数据读取（订单、认养、说说）逐个切到 `XiangmoAPI`，失败回退。