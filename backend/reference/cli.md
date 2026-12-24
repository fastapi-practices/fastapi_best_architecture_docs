---
url: /fastapi_best_architecture_docs/backend/reference/cli.md
description: fba 内置了便利的 CLI 支持，安装依赖后，尝试在终端输入 fba -h 或 fba --help 以查看更多信息
---
::: tip
如果通过 AI 执行初始化、迁移、格式化或插件安装流程，建议在提示词中附上 ，让命令顺序与 fba CLI 约定保持一致
:::

fba 内置了便利的 CLI 支持，安装依赖后，尝试在终端输入 `fba -h` 或 `fba --help` 以查看更多信息

::: window img
![cli](/images/cli.png)
:::

## 插件安装检测

`fba add` 提供 `--dry-run` 选项，只检测插件安装条件，不实际安装插件

```shell:no-line-numbers
fba add --path /path/to/plugin.zip --dry-run
```

检测项与使用方法详见[插件安装](../../plugin/install.md#安装前检测)
