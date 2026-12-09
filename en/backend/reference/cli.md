---
url: /fastapi_best_architecture_docs/en/backend/reference/cli.md
description: >-
  fba includes a convenient CLI. After installing dependencies, try fba -h or
  fba --help in the terminal for more information.
---
::: tip
If you use AI for initialization, migrations, formatting, or plugin installation, attach  in the prompt so command order stays consistent with fba CLI conventions.
:::

fba includes a convenient CLI. After installing dependencies, try `fba -h` or `fba --help` in the terminal for more information.

::: window img
![cli](/images/cli.png)
:::

## Plugin Installation Check

`fba add` provides the `--dry-run` option, which checks the plugin installation conditions without installing the plugin.

```shell:no-line-numbers
fba add --path /path/to/plugin.zip --dry-run
```

See [Plugin Installation](../../plugin/install.md#pre-install-check) for the check items and usage details.
