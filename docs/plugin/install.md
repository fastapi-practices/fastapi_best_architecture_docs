---
title: 插件安装
description: 插件安装：使用 fba CLI 或手动方式安装插件，并完成插件 SQL 与配置初始化。
---

::: tip
下面的命令也可以直接交给 AI 执行，让它按 fba 的 CLI 约定完成安装：<FbaSkillInstall />
:::

## 后端

::: warning
后端插件安装和卸载操作仅在开发环境可用，生产环境建议通过部署流程提前内置并验证插件
:::

:::: tabs
@tab CLI

1. 在后端项目根目录打开终端（确保已激活虚拟环境）
2. 输入 `fba add -h` 获取相关信息
3. 使用 ZIP 压缩包安装：`fba add --path /path/to/plugin.zip`
4. 使用 Git 仓库安装：`fba add --repo-url https://github.com/username/plugin.git`
5. 如不需要自动执行插件 SQL，添加 `--no-sql`
6. 根据插件说明（README.md）检查并修正自动追加的环境变量和相关配置
7. 重启服务

CLI 安装会自动安装插件依赖、同步插件模型表、执行匹配主键模式的 PostgreSQL 初始化 SQL，并将插件 `.env.example` 追加到 `backend/.env`

@tab ZIP

1. 获取打包好的插件 zip 压缩包 <Badge type="warning" text="二选一" />
   - 下载插件仓库为 zip 压缩包

     ::: details GitHub 示例
     ![zip](/images/plugin_zip.png)
     :::

   - 通过 fba 插件下载接口下载的 zip 压缩包

2. 确认压缩包根目录内包含 `plugin.toml` 和 `README.md`
3. 将 zip 压缩包通过 fba zip 插件安装接口进行安装
4. 根据插件说明（README.md）检查并修正自动追加的环境变量和相关配置
5. 根据插件 SQL 说明完成数据库初始化
6. 重启服务

ZIP 文件名会作为插件目录名的来源，建议与插件名或仓库名保持一致，并避免使用短横线等不能作为 Python 包名的字符

@tab Git

1. 获取插件 Git 仓库地址
2. 通过 fba Git 插件安装接口或 `fba add --repo-url <repo-url>` 进行安装
3. 根据插件说明（README.md）检查并修正自动追加的环境变量和相关配置
4. 如果通过接口安装，根据插件 SQL 说明完成数据库初始化
5. 重启服务

@tab 手动

1. 获取插件仓库源码并下载
2. 将下载的源码文件夹拷贝到 `backend/plugin` 目录下（插件文件夹需要与仓库名保持一致）
3. 执行 `fba deps --plugin <plugin>` 安装插件依赖
4. 根据插件说明（README.md）添加环境变量和相关配置
5. 根据主键模式执行插件 `sql/postgresql` 目录下对应的初始化脚本
6. 同步插件模型表或生成迁移文件
7. 重启服务

::::

::: warning
对于私有仓库，需要将 Token 嵌入 URL 中进行认证：`https://<TOKEN>@github.com/username/private-repo.git`
:::

## 安装前检测

`fba add` 支持 `--dry-run` 选项：只检测插件安装条件，不实际安装插件

```shell:no-line-numbers
fba add --path /path/to/plugin.zip --dry-run
fba add --repo-url https://github.com/username/plugin.git --dry-run
```

检测过程只解析插件文件并校验安装前置条件，**不安装插件、不执行插件代码、不修改项目文件**

检测项如下：

| 检测项 | 说明 |
| --- | --- |
| 插件清单 | `plugin.toml` 是否存在且可解析 |
| fba 版本兼容性 | 清单声明的 `fba_version` 区间是否匹配当前 fba 版本 |
| 清单字段校验 | 清单字段是否符合插件规范 |
| 插件结构 | `README.md`、`__init__.py` 等必要文件是否齐全 |
| 安装状态 | 插件是否已经安装 |
| 插件依赖 | `depends_on` 声明的依赖插件是否已经安装 |
| SQL 脚本 | 涉及数据表时，`sql/postgresql` 下的初始化与销毁脚本是否齐全 |
| 环境变量 | 是否提供 `.env.example` |
| 依赖包 | 是否提供 `requirements.txt` |
| 数据表冲突 | 插件模型表是否与现有数据表重名 |
| 菜单权限冲突 | 插件菜单名称与权限标识是否与现有菜单重复 |
| 接口冲突 | 插件路由是否与现有接口路径冲突 |

检测结果以表格形式输出，每项标注「通过」或「未通过」并给出说明。全部通过时会输出对应的安装命令；存在未通过项时，命令以非零状态码退出

::: tip
数据表、菜单权限与接口冲突检测基于当前项目的源码做静态分析，不依赖数据库连接，因此可以在安装前反复执行
:::

::: warning
前端插件不支持 `--dry-run` 检测
:::

::: note
`--dry-run` 只做检测，不受「插件安装仅在开发环境可用」的限制，可在任意环境执行
:::

## 前端

:::: tabs
@tab CLI

1. 在后端项目根目录打开终端（确保已激活虚拟环境）
2. 输入 `fba add -h` 获取相关信息
3. 使用 Git 仓库安装：`fba add --frontend --repo-url https://github.com/username/plugin-ui.git`
4. 按提示输入前端项目根路径
5. 根据插件说明（README.md）进行相关配置
6. 重启前端服务

前端插件 CLI 当前仅支持 Git 仓库安装，仓库名中的 `_ui` 或 `-ui` 后缀会在安装到本地插件目录时自动移除

@tab 手动

1. 获取插件仓库源码并下载
2. 将下载的源码文件夹拷贝到 `apps/web-antdv-next/src/plugins` 目录下（插件文件夹需要删除 `_ui` 或 `-ui` 后缀）
3. 根据插件说明（README.md）进行相关配置
4. 重启前端服务

::::
