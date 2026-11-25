---
title: 'ChatGPT, Work and Codex in One Minute'
createTime: 2026-10-18 20:45
tags:
  - AI
permalink: /en/blog/c5a9tqlc/
description: ChatGPT can already read files, browse the web and call tools through MCP — so why split it into Chat, Work and Codex? The core difference is how much work you want AI to take on, and what really separates the three is the sandbox and the execution loop behind them.
---

A question I hear a lot: ChatGPT can already read files, browse the web and call tools through MCP — so why split it into three modes, **Chat**, **Work** and **Codex**?

There is really only one answer: **how much work you want AI to take on.**

## Chat: the advisor

Think of an advisor sitting next to you. You ask, it suggests and analyzes, and you get the job done together.

Research, reading announcements, discussing options, rewriting copy — mostly one question, one answer. With MCP connected, it can also call the external tools you authorized.

## Work: the assistant taking over the whole job

You tell it what the final result should be, and it researches, processes files and operates software on its own, then hands the result back.

For example, give it ten earnings reports and ask it to research and compare them, and it comes back with a complete slide deck or spreadsheet. It can run many steps in a row; you stay in charge of the requirements, checking the results and approving key actions.

## Codex: the programmer who can operate the computer

You tell it what to build or change, and it writes code, edits files and runs tests. It also does research and file processing — its interface simply leans more toward developers.

## Where the difference lies

Chat **answers your questions**, Work **does the job for you**, Codex **develops and maintains the program for you**.

Worth keeping in mind: the three modes overlap in capability. Chat can operate tools too, and Codex is not only about writing code. The dividing line is not "can or cannot", but **who leads by default, and at what pace the work proceeds**.

## Which one to use

- Everyday discussion, research, rewriting copy → Chat
- A complete report, deck or spreadsheet → Work
- Anything involving code or a technical project → Codex

## Why the split exists: sandbox and execution loop

What really separates these three modes is the **sandbox and the execution loop** behind them.

Chat is typing on a web page, and whether an answer holds up depends on a human reading it. Work and Codex, on the other hand, are backed by an independent virtual container with its own terminal, file tree and execution permissions.

With an independent container, the model can run the script it just wrote in place, read the error log and roll back and retry on its own — which is what users see as fully managed automation.

The cost is just as real: the platform has to spin up and tear down lightweight sandboxes in real time in the data center. The GPU memory and system scheduling overhead per interaction is many times that of plain chatting. This is the most concrete cost boundary between "can execute automatically" and "only gives advice".
