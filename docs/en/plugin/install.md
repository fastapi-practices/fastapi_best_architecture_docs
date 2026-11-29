---
title: Plugin Installation
description: Plugin installation — install plugins with the fba CLI or manually, then run plugin SQL and configuration.
---

::: tip
You can also hand the commands below to AI and let it install plugins following fba CLI conventions: <FbaSkillInstall />
:::

## Backend

::: warning
Backend plugin install and uninstall are available only in development. In production, built-in and verify plugins through the deployment process in advance.
:::

:::: tabs
@tab CLI

1. Open a terminal in the backend project root (ensure the virtual environment is activated)
2. Run `fba add -h` for help
3. Install from a ZIP package: `fba add --path /path/to/plugin.zip`
4. Install from a Git repository: `fba add --repo-url https://github.com/username/plugin.git`
5. To skip automatic plugin SQL execution, add `--no-sql`
6. Check and fix auto-appended environment variables and related config per the plugin README.md
7. Restart the service

CLI installation automatically installs plugin dependencies, syncs plugin model tables, runs PostgreSQL initialization SQL matching the primary-key mode, and appends the plugin `.env.example` to `backend/.env`.

@tab ZIP

1. Obtain a packaged plugin zip <Badge type="warning" text="choose one" />
   - Download the plugin repository as a zip

     ::: details GitHub example
     ![zip](/images/plugin_zip.png)
     :::

   - Or a zip downloaded via the fba plugin download API

2. Confirm the zip root contains `plugin.toml` and `README.md`
3. Install the zip via the fba zip plugin install API
4. Check and fix auto-appended environment variables and related config per the plugin README.md
5. Complete database initialization per the plugin SQL instructions
6. Restart the service

The ZIP filename becomes the plugin directory name. Prefer matching the plugin or repository name, and avoid hyphens and other characters that cannot be used as Python package names.

@tab Git

1. Obtain the plugin Git repository URL
2. Install via the fba Git plugin install API or `fba add --repo-url <repo-url>`
3. Check and fix auto-appended environment variables and related config per the plugin README.md
4. If installing via API, complete database initialization per the plugin SQL instructions
5. Restart the service

@tab Manual

1. Obtain and download the plugin repository source
2. Copy the source folder into `backend/plugin` (the plugin folder name must match the repository name)
3. Run `fba deps --plugin <plugin>` to install plugin dependencies
4. Add environment variables and related config per the plugin README.md
5. Run the matching initialization scripts under the plugin `sql/postgresql` directory for the primary-key mode
6. Sync plugin model tables or generate migration files
7. Restart the service

::::

::: warning
For private repositories, embed a token in the URL for authentication: `https://<TOKEN>@github.com/username/private-repo.git`
:::

## Pre-install Check

`fba add` supports the `--dry-run` option: it checks the plugin installation conditions without installing the plugin.

```shell:no-line-numbers
fba add --path /path/to/plugin.zip --dry-run
fba add --repo-url https://github.com/username/plugin.git --dry-run
```

The check only parses the plugin files and validates the installation prerequisites. It **does not install the plugin, does not execute plugin code, and does not modify project files**.

Check items:

| Item | Description |
| --- | --- |
| Plugin manifest | Whether `plugin.toml` exists and can be parsed |
| fba version compatibility | Whether the declared `fba_version` range matches the current fba version |
| Manifest field validation | Whether the manifest fields comply with the plugin specification |
| Plugin structure | Whether required files such as `README.md` and `__init__.py` are present |
| Installation state | Whether the plugin is already installed |
| Plugin dependencies | Whether the plugins declared in `depends_on` are already installed |
| SQL scripts | Whether the initialization and destroy scripts under `sql/postgresql` are complete when the plugin owns tables |
| Environment variables | Whether `.env.example` is provided |
| Requirements | Whether `requirements.txt` is provided |
| Table conflicts | Whether the plugin model tables duplicate existing tables |
| Menu and permission conflicts | Whether the plugin menu names and permission identifiers duplicate existing menus |
| Route conflicts | Whether the plugin routes duplicate existing API paths |

The result is printed as a table, marking every item as passed or not passed with an explanation. When all items pass, the matching install command is printed; when any item fails, the command exits with a non-zero status code.

::: tip
Table, menu, permission, and route conflict detection is a static analysis over the current project source code. It does not require a database connection, so you can run it repeatedly before installing.
:::

::: warning
The `--dry-run` check is not available for frontend plugins.
:::

::: note
`--dry-run` only performs the check, so it is not restricted by the "plugin installation is only available in the development environment" rule and can run in any environment.
:::

## Frontend

:::: tabs
@tab CLI

1. Open a terminal in the backend project root (ensure the virtual environment is activated)
2. Run `fba add -h` for help
3. Install from a Git repository: `fba add --frontend --repo-url https://github.com/username/plugin-ui.git`
4. Enter the frontend project root path when prompted
5. Configure per the plugin README.md
6. Restart the frontend service

Frontend plugin CLI currently supports Git repository installation only. The `_ui` or `-ui` suffix in the repository name is automatically removed when installing into the local plugin directory.

@tab Manual

1. Obtain and download the plugin repository source
2. Copy the source folder into `apps/web-antdv-next/src/plugins` (remove the `_ui` or `-ui` suffix from the plugin folder name)
3. Configure per the plugin README.md
4. Restart the frontend service

::::
