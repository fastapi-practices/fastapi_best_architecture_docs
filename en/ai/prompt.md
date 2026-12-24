---
url: /fastapi_best_architecture_docs/en/ai/prompt.md
description: >-
  Prompts are not about quantity — they are about usefulness. Ineffective
  prompts only add burden to the LLM.
---
Prompts are not about quantity — they are about usefulness. Ineffective prompts only add burden to the LLM.

[Introduction to Prompt](../blog/claude-ai-ecosystem.md){.read-more}

## Git Operations

```markdown
## Git

Disable any automatic git save related actions (add, commit...).
```

## File Writes

```markdown
## File write

When writing too much file content at one time, always write in batches.
```

## Unittest

```markdown
## Unittest

Do not over-add unit tests, and do not over-split functions for redundant unit tests.
```

## SQL or ORM

```markdown
## SQL or ORM

No SQL script or ORM in any language allows large SQL compositions and N+1 operations.

Operations such as full table loading are prohibited; any operation must have conditions attached.
```

## Plugin Task

::: tip
Install fba skills before use:&#x20;
:::

```markdown
Use the fba skill for this plugin task: <for example: convert an existing feature / develop a new plugin / check and prepare for release>

- Project or plugin directory: <directory>
- Plugin name: <plugin_name>
- Plugin type: <backend / frontend>

Read the relevant conventions and give a short plan first. Wait for my confirmation before changing files
Run the necessary checks after implementation and complete the marketplace self-check before publishing
If the fba skill or another required tool is unavailable, tell me first. Do not install it or assume it is available
Do not run git add, commit, push, fork, or PR actions without my explicit approval
```
