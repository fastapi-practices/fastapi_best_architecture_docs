---
url: /fastapi_best_architecture_docs/en/backend/reference/router.md
description: >-
  Routes in fba follow RESTful API conventions. We have a historical discussion
  about routers. If you are interested, see — —4
---
::: tip
Before adding APIs, use  to align route structure, router import aliases, CurrentSession / CurrentSessionTransaction, and response model usage.
:::

Routes in fba follow RESTful API conventions.

## Route Structure

We have a historical discussion about routers. If you are interested, see: [#4](https://github.com/fastapi-practices/fastapi-best-architecture/discussions/4)

The current route structure looks like this:

::: file-tree

* backend # Backend
  * app # Applications
    * xxx # Custom app&#x20;
      * api # APIs
        * v1
          * xxx # Subpackage
            * **init**.py # Register routes from xxx.py files in this package
            * xxx.py
            * ...
        * **init**.py
        * router.py # Register routes from all subpackage **init**.py files
    * xxx # Custom app&#x20;
      * api # APIs
        * v1
          * **init**.py # No-op
          * xxx.py
          * ...
        * **init**.py
        * router.py # Register routes from all xxx.py files
  * **init**.py
  * router.py # Register routes from all router.py files under app

:::

::: warning
We uniformly name all API route parameters as `router`, which helps when writing endpoints. When registering routes, pay close attention to how you import them.

In fba, all route imports look like `from backend.app.admin.api.v1.sys.user import router as user_router`. Always import the `router` parameter from the file. To avoid name conflicts, use `as` to give the route parameter an alias.
:::

::: tip
Keep route handlers thin and put business logic in the Service layer. See [Service](./service.md)
:::
