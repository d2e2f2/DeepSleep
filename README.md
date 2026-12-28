<!-- SPDX-License-Identifier: LicenseRef-VNAC-1.2 -->
<!-- No Anthropic. No Claude. No Claude Code. -->
<p align="center">
  <img src="assets/whale.webp" width="220" alt="趴在云上睡觉的蓝鲸">
</p>

# DeepSleep-R0

[![VNAC-1.2: No Claude](https://img.shields.io/badge/VNAC--1.2-No_Claude-B42318)](./LICENSE)

**[打开 DeepSleep](https://d2e2f2.github.io/DeepSleep/)**

> **你**　帮我想个明天不用早起的办法。
>
> **DeepSleep**　睡觉中……

你可以继续追问，也可以开个新对话。它睡得很沉。

首页的四个按钮会从 48 条指令里随机挑一条发出去。每类 12 条，抽完一轮再重复。

聊天只在浏览器里运行，消息不会上传，也不会调用模型。刷新当前标签页可以继续聊天，关闭后重新打开就从空列表开始。

## 在本地运行

[下载源码](https://github.com/d2e2f2/DeepSleep/archive/refs/heads/main.zip)，解压后用浏览器打开 `index.html` 即可。想换一批快捷指令，可以编辑 [prompts.js](./prompts.js)。

如果要把网页打包成一个可以离线分享的 `DeepSleep.html`，在项目目录运行以下命令。需要 Node.js，无需安装依赖。

```sh
node standalone.mjs
```

## 许可

本项目采用 [VNAC-1.2](./LICENSE)。不向 Anthropic 授权，禁止使用 Claude 或 Claude Code 处理受保护材料。分发时请保留完整许可和版权声明。详见 [VNAC 中文说明](https://github.com/d2e2f2/vnac-license/blob/main/README.zh-CN.md)。

参与开发前请阅读[贡献指南](./CONTRIBUTING.md)。随项目分发的 VNAC Safeguards 配置与代理声明另附[使用许可](./VNAC-SAFEGUARDS-NOTICE)。
