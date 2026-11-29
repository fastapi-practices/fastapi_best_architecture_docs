---
title: 精简版
description: FastAPI 最佳架构精简版基于 Copier 模板构建，通过功能开关按需裁剪模块，保留核心分层和最小可运行代码，降低二次改造成本
---

FastAPI 最佳架构精简版基于 [Copier](https://copier.readthedocs.io/) 模板构建，在保留核心分层与最小可运行代码的同时，通过功能开关按需裁剪模块，降低二次改造成本

::: tip
精简版不再是独立维护的静态仓库，而是主仓库的 `slim` 分支，模板随主干持续演进
:::

## 创建项目

模板源为主仓库的 [`slim` 分支](https://github.com/fastapi-practices/fastapi-best-architecture/tree/slim)

```shell:no-line-numbers
uvx --from copier copier copy \
  --vcs-ref slim \
  https://github.com/fastapi-practices/fastapi-best-architecture.git \
  my-app
```

按提示填写项目信息并选择功能开关，也可用 `--data key=value` 直接指定

## 功能开关

| 开关 | 默认 | 说明 |
| --- | --- | --- |
| `enable_task` | `true` | Celery worker / beat |
| `enable_flower` | `true` | Celery Flower 任务监控（需 Celery 任务模块） |
| `enable_snowflake` | `false` | 雪花算法主键（关闭时使用数据库自增主键） |
| `enable_monitor_online` | `true` | 在线用户监控 API（需 Socket.IO） |
| `enable_monitor` | `true` | 服务器监控与 Redis 监控 API（同一开关） |
| `enable_metrics` | `true` | Prometheus 指标采集 |
| `enable_traces` | `true` | OpenTelemetry 链路追踪与 Tempo |
| `enable_logs` | `false` | Loki 日志聚合（日志量很大，默认关闭） |
| `enable_docker` | `true` | Dockerfile / docker-compose / Nginx / Supervisor 部署配置 |
| `enable_socketio` | `true` | Socket.IO 与任务通知 |
| `enable_login_log` | `true` | 登录日志 |
| `enable_opera_log` | `true` | 操作日志 |
| `enable_password_history` | `true` | 密码历史校验与记录 |
| `enable_login_captcha` | `true` | 登录图形验证码 |
| `enable_plugin_dict` | `true` | 数据字典插件 |
| `enable_plugin_email` | `true` | 邮件插件与邮箱换绑 |
| `enable_plugin_notice` | `true` | 通知公告插件 |
| `enable_plugin_oauth2` | `true` | OAuth2 社交登录插件 |

始终保留：用户、角色、部门、菜单、RBAC、数据权限、Config 插件、登录锁定、密码过期、会话管理与多端登录控制、pytest 测试代码、本地文件上传、后台插件管理能力

## 可观测性分层

可观测性拆为三层，可按需组合（`enable_logs` 默认关闭，因为应用日志经 OTLP 汇入 Loki 后量非常大）

| 层 | 开关 | 代码 | 部署 |
| --- | --- | --- | --- |
| 指标 | `enable_metrics` | Prometheus 指标中间件、`/metrics` 端点 | `fba_prometheus` 容器、Grafana 指标面板 |
| 链路 | `enable_traces` | OpenTelemetry 追踪器与探针 | `fba_tempo` 容器、`fba_alloy`（OTLP 网关） |
| 日志 | `enable_logs` | OpenTelemetry 日志导出 | `fba_loki` 容器、Grafana 日志数据源 |

Grafana 容器在三层中任意一层开启时自动启用；三层全部关闭时不保留 `deploy/backend/grafana/`

## 主键策略

默认使用数据库自增主键；开启 `enable_snowflake` 后改用雪花算法，此时需要配置 `SNOWFLAKE_DATACENTER_ID` 与 `SNOWFLAKE_WORKER_ID`（或由 Redis 自动分配节点），插件也会要求提供 `init_snowflake.sql` / `destroy_snowflake.sql` 脚本

## Docker 与 Supervisor

Nginx 与 Supervisor 属于 Docker 部署的一部分，`enable_docker` 关闭时不再单独保留 `deploy/backend/nginx.conf` 与 `deploy/backend/supervisor/`

关闭 `enable_docker` 的项目不带任何容器与进程管理配置，使用本地命令启动：

```shell:no-line-numbers
uv run fba run
```

## 启动项目

```shell:no-line-numbers
cd my-app
cp backend/.env.example backend/.env
uv sync
uv run fba run
```

## 同步模板更新

生成的项目可通过 Copier 持续跟进 `slim` 分支变更（`slim` 会随主干更新）

```shell:no-line-numbers
uvx --from copier copier update --vcs-ref slim
```

::: note
`slim` 模板分支自身跟随主干更新的流程见仓库根目录 `SYNC.md`，该文件不会随模板分发
:::

## 历史精简版本

::: caution
以下精简版本已不再实时同步，我们目前正在寻找维护人员
:::

### SQLAlchemy

<LinkCard
title="fba-slim"
description="FastAPI 企业级后端架构解决方案（简化版）"
href="https://github.com/wu-clan/fastapi_sqlalchemy_mysql"
icon="https://wu-clan.github.io/picx-images-hosting/logo/fba.png"
/>

### Tortoise-ORM

<LinkCard
title="fastapi_tortoise_mysql"
description="fastapi + pydantic-v2 + tortoise-orm + aerich + mysql + redis"
href="https://github.com/fastapi-practices/fastapi_tortoise_mysql"
icon="https://wu-clan.github.io/picx-images-hosting/logo/fba.png"
/>
