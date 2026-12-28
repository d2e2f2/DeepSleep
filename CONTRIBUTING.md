<!-- SPDX-License-Identifier: LicenseRef-VNAC-1.2 -->
<!-- No Anthropic. No Claude. No Claude Code. -->
# 参与 DeepSleep 开发

## 打开项目前

请先检查编辑器的模型路由、自动回退、后台索引和自动审查设置。不要把项目内容或投稿交给 [VNAC-1.2 第 4 条](./LICENSE) 禁止的模型或编程代理，包括 Claude 和 Claude Code。即使换用其他模型，也不能使用 Claude Code。

仓库采用 [VNAC Safeguards](https://github.com/d2e2f2/vnac-license/blob/main/examples/safeguards/README.zh-CN.md)。部分客户端可能在读取项目声明前就已加载文件，请在客户端关闭受禁的处理路径。分发这些配置和代理声明时，请一并保留 [VNAC-SAFEGUARDS-NOTICE](./VNAC-SAFEGUARDS-NOTICE)。

## 提交改动

- 确认你有权按 VNAC-1.2 授权自己的贡献，且没有代表被排除的主体投稿。
- 保留原有版权和许可声明，说明改动内容及作者。为适用的新源码文件添加与现有文件一致的许可头。
- 说明如何验证改动。改动聊天功能时，打开 `index.html` 试发一条消息，确认仍只显示「睡觉中」。再试一下切换对话、刷新和关闭标签页后重开。
- 改动打包逻辑时，运行 `node standalone.mjs`，离线打开生成的 `DeepSleep.html`，确认交互可用并保留完整许可。

## 署名检查

推送和提交拉取请求时，[Claude attribution](./.github/workflows/no-claude.yml) 会检查提交作者和提交者的邮箱、提交信息，以及拉取请求的标题和说明。检查不读取源码内容。

明确的工具署名或机器人地址会使检查失败，可能涉及工具使用的表述会触发警告。遇到误报请在拉取请求里说明上下文，保留真实署名供维护者复核。检查结果无法单独证明是否使用过某种工具。
