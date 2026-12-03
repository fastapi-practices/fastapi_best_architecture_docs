---
url: /fastapi_best_architecture_docs/cli.md
description: 此 CLI 工具的实现与后端内置存在些许不同，目标用于完整的前后端工程
---
此 CLI 工具的实现与[后端内置](./backend/reference/cli.md)存在些许不同，目标用于完整的前后端工程

功能点包含：

* 一键创建、配置、管理 fba 工程（交互式引导流程）
* 一键运行 fba / fba_ui 项目
* 前后端插件一键管理
* ...

如果你正在通过 fba 前后端构建项目，此工具将大幅简化项目初始化和日常开发操作

## 使用方式

1. 安装 fba-cli

   ```bash
   npm install -g @fba/cli
   ```

2. 通过在终端输入 `fba-cli -h` 获取相关信息

::: warning
fba-cli 是严格的工程级 CLI 工具，在使用前，必须将前后端定义为 [通用项目或后端为主的项目结构](./architecture.md#项目结构)
:::
