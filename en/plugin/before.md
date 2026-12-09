---
url: /fastapi_best_architecture_docs/en/plugin/before.md
description: >-
  Provide a co-creation platform that moves away from tightly coupled
  integrations and lets features snap together like Lego bricks.
---
::: warning
To protect your rights, please carefully read this document before using plugins.
:::

## Vision

Provide a co-creation platform that moves away from tightly coupled integrations and lets features snap together like Lego bricks.

The project provides basic plugin management for install, enable/disable, download, and uninstall. The marketplace is mainly for discovery and navigation. Third-party plugin quality, updates, pricing, and technical support remain the responsibility of plugin developers.

## Groups

The marketplace organizes plugins into four groups so they are easier to find and filter. Each plugin belongs to both a side group and a maintainer group, for example "Backend · Official".

* **Backend**: plugins installed into `backend/plugin`
* **Frontend**: plugins installed into the frontend project; repository names end with `_ui` or `-ui`
* **Official**: maintained by the `fastapi-practices` organization
* **Community**: maintained by community developers

Every plugin also carries an inclusion category that explains how it entered the marketplace

* **PR inclusion**: a PR was opened against the [fba plugins repository](https://github.com/fastapi-practices/plugins) and passed review
* **Topic inclusion**: the repository carries the `fba-plugin` topic and was collected automatically, no PR required

## Development

See [Plugin Development](dev.md).

## Is It Paid?

Depends on the plugin developer.

## Is Source Code Provided?

Depends on the plugin developer.

## Can It Be Used Commercially?

Depends on the plugin developer.

## Technical Support

Contact the plugin developer yourself.

## Disclaimer

* We are not liable for losses caused by malicious plugin programs
* We are not liable if paid plugin authors abandon their products
