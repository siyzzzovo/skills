# skills

个人 Codex Skill 的源码库。项目脚本使用 Node.js，Skill 安装目录只保存生成副本。

## 新建

```bash
npm run create -- review-resume
```

需要资源目录时，把它们作为第二个参数传入：

```bash
npm run create -- review-resume scripts,references
```

创建后完成 `skills/review-resume/SKILL.md`，并按需更新 `agents/openai.yaml`。

## 校验

```bash
npm run validate
```

该命令扫描 `skills/` 下的全部 Skill，并逐个调用 Codex 官方校验器。

## 安装

```bash
npm run install -- review-resume
```

默认安装到 `${CODEX_HOME}/skills`；未设置 `CODEX_HOME` 时使用 `~/.codex/skills`。如果同名目录已经存在，安装会停止，不会覆盖。
