# money-keywords skill 快照

这里放的是 `money-keywords` skill 的只读快照，用于版本记录和 review。

- **真实来源**：`~/.agents/skills/money-keywords`（`~/.claude/skills/money-keywords` 是它的软链）
- **当前版本**：见 `money-keywords/manifest.json` 的 `version`（快照时为 `1.3.1`）
- **快照日期**：2026-12-04
- **不要直接改这里**：改源目录，然后运行同步脚本。

## 同步

```bash
cd ~/DEV/Personal/How-to-Make-Money/game-sites-money-keywords
./skills/sync-money-keywords.sh
```

脚本会：

1. 从 `~/.agents/skills/money-keywords/` 同步到 `skills/money-keywords/`
2. 排除 `.DS_Store`、`__pycache__`、`*.pyc`
3. `--delete` 删除快照里源目录已不存在的文件

同步后 `git status` 会显示变更，按正常流程 commit/push。

## 为什么用快照而不是软链

- skill 源目录不在 git 仓库里，没法直接 push；
- 快照让每次 skill 改动都能在 monorepo 里留下 diff 和历史；
- 运行时仍以 `~/.claude/skills/money-keywords` 为准，快照不参与加载。

## 目录

```
skills/
├── README.md                 # 本文件
├── sync-money-keywords.sh    # 源 → 快照同步
└── money-keywords/           # 快照本体（SKILL.md、references、scripts、templates、manifest.json）
```
