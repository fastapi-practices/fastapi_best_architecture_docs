---
url: /fastapi_best_architecture_docs/ai/llms.md
description: 本指南介绍如何让 Cursor、Windsurf 和 Claude 等 AI 工具更好地理解 fba
---
本指南介绍如何让 Cursor、Windsurf 和 Claude 等 AI 工具更好地理解 fba

## 什么是 llms.txt？

我们支持通过 llms.txt 文件向大语言模型（LLMs）提供 fba 文档。此功能可帮助 AI 工具更好地理解 fba 的后端架构、API 及使用模式

## 可用资源

我们提供多个 llms.txt 路由来帮助 AI 工具访问文档：

* [llms.txt](https://docs.fba.wu-clan.cc/llms.txt) - 包含主要文档入口和链接的结构化概览
* [llms-full.txt](https://docs.fba.wu-clan.cc/llms-full.txt) - 提供包含实现细节和示例的完整文档

## 在 AI 工具中的使用

### Cursor

在 Cursor 中使用 @Docs 功能将 llms.txt 文件添加到项目上下文中。这有助于 Cursor 基于 fba 文档提供更准确的代码建议和解释

[详细了解 Cursor 中的 @Docs 功能](https://cursor.com/cn/docs/context/mentions#docs)

### Claude Code

在 Claude Code 中，将 llms.txt 添加到工作区的知识库（Docs / Context Files）配置中，即可在代码补全与解释时引用其中的内容，从而提升对
fba 架构和开发规范的理解

[详细了解 Claude Code 文档上下文配置](https://code.claude.com/docs)

### Gemini CLI

在 Gemini CLI 中，可以通过 --context 参数或在 .gemini/config.json 中指定 llms.txt 文件路径，让 Gemini 在回答和生成代码时参考该文档

[详细了解 Gemini CLI 上下文配置](https://ai.google.dev/gemini-api/docs?hl=zh-cn)

## 其他 AI 工具

任何支持 llms.txt 的 AI 工具均可使用以上路径来更好地理解 fba

## 让 AI 按规范写代码

llms.txt 解决「AI 读不懂 fba」，fba skill 解决「AI 动手不守 fba 的规矩」，安装&#x20;

两者可以同时使用：llms.txt 提供文档上下文，fba skill 提供脚手架命令与开发约定
