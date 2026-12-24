---
url: /fastapi_best_architecture_docs/backend/reference/oauth2.md
description: >-
  我们在 fba 中使用 fastapi-oauth20 集成 OAuth 2.0，您可以在 backend/plugin/oauth2
  目录中查看我们的官方实现…
---
我们在 fba 中使用 [fastapi-oauth20](https://github.com/fastapi-practices/fastapi-oauth20) 集成 OAuth 2.0，您可以在
`backend/plugin/oauth2` 目录中查看我们的官方实现示例

此授权方式适用于第三方平台认证登录，第三方授权成功后，将依据第三方平台信息自动创建本地用户并自动授权登录，用户只需同意第三方授权即可

::: note
内置 `oauth2` 插件已提供 GitHub、Google 的官方实现示例。想要接入其他 OAuth 2.0 平台时，你仍需要先了解 OAuth 2.0 相关知识，并遵循第三方平台认证要求，获取第三方平台授权密钥，再参考内置插件完成扩展
:::
