---
url: /fastapi_best_architecture_docs/en/index.md
---
::: center

## FAQ

:::

::: collapse accordion

* What does fba add on top of plain FastAPI?

  On top of FastAPI it ships a three-layer architecture, RBAC, JWT, caching, end-to-end logging, timezone handling, Docker, a plugin system, and other enterprise essentials — ready out of the box, no scaffolding from scratch.

* Why three-layer architecture instead of DDD?

  Three-layer is a lightweight take on DDD ideas: low onboarding cost, clear boundaries, and room to evolve toward full DDD later.

* Does it support multi-tenancy?

  Yes. Experimental multi-tenancy is already available on the backend — see [PR #1101](https://github.com/fastapi-practices/fastapi-best-architecture/pull/1101). Frontend support is not included yet.

* Can it be used commercially?

  MIT licensed, free for commercial use forever, fully open source. If the project helps you, consider becoming a sponsor or contributor.

* Which databases are supported?

  Starting from fba 2.0.0, PostgreSQL is the only supported database; Redis as the cache and queue foundation. Other databases can be adapted easily with AI assistance.

* How do I enable AI-powered workflows?

  Install  to give Claude Code, Cursor, Trae, and similar tools fba-specific context and scaffolding commands.
  :::

::: center

## Contributors

:::
