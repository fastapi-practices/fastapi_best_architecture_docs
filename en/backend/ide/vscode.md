---
url: /fastapi_best_architecture_docs/en/backend/ide/vscode.md
description: >-
  Visual Studio Code website If you want to debug fba in VS Code, create a
  .vscode/launch.json file and add the following configuration
---
[**Visual Studio Code** website](https://code.visualstudio.com/){.read-more}

## DEBUG

If you want to debug fba in VS Code, create a `.vscode/launch.json` file and add the following configuration:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "fba 调试程序",
      "type": "debugpy",
      "request": "launch",
      "program": "${workspaceFolder}/backend/run.py",
      "console": "integratedTerminal",
      "cwd": "${workspaceFolder}/backend",
      // 指定 python 解释器，请根据实际情况自行修改
      //"python": "${workspaceFolder}/.venv/bin/python", // MacOS or Linux
      //"python": "${workspaceFolder}/.venv/Scripts/python.exe",  // Windows
      "env": {
        "PYTHONPATH": "${workspaceFolder};${env:PYTHONPATH}"
      },
      "envFile": "${workspaceFolder}/backend/.env",
      "justMyCode": true
    },
    {
      "name": "Python 调试程序",
      "type": "debugpy",
      "request": "launch",
      "program": "${file}",
      "console": "integratedTerminal",
      // 指定 python 解释器，请根据实际情况自行修改
      //"python": "${workspaceFolder}/.venv/bin/python", // MacOS or Linux
      //"python": "${workspaceFolder}/.venv/Scripts/python.exe",  // Windows
      "env": {
        "PYTHONPATH": "${workspaceFolder};${env:PYTHONPATH}"
      },
      "envFile": "${workspaceFolder}/backend/.env",
      "justMyCode": true
    }
  ]
}

```

### Screenshot

![vscode debug](/images/vscode_debug.png)
