# css-train monorepo

基于 pnpm workspace 的 React 18 + Vite 项目，子应用位于 `packages/lottery-app`。

## 开发

- 安装依赖：`pnpm install`
- 本地运行：`pnpm dev`
- 构建：`pnpm -F lottery-app build`
- 产物目录：`packages/lottery-app/dist`

## 推送到 GitHub

Windows 环境下推荐先安装 Git（和可选的 GitHub CLI）：

1) 安装 Git（任选其一）
- 官方安装包：https://git-scm.com/download/win
- 或使用 winget：`winget install --id Git.Git -e`

2) 配置 Git 用户（首次使用）：
```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

3) 初始化并提交：
```powershell
cd e:\mettingReview\css-train
git init
git add .
git commit -m "chore: init monorepo with lottery-app"
```

4) 创建 GitHub 仓库并推送（三选一）：
- 方式 A（网页创建）：在 GitHub 新建仓库，得到远程地址，例如
  `https://github.com/<your-username>/css-train-monorepo.git`，然后：
```powershell
git branch -M main
git remote add origin https://github.com/<your-username>/css-train-monorepo.git
git push -u origin main
```
- 方式 B（GitHub Desktop）：用 Desktop 打开此文件夹，点击“Publish repository”。
- 方式 C（GitHub CLI）：
```powershell
winget install GitHub.cli
gh auth login
# 登录后执行：
gh repo create css-train-monorepo --private --source . --remote origin --push
```

> 提示：如果仓库是公共站点并部署到 GitHub Pages，记得根据仓库名设置 `packages/lottery-app/vite.config.ts` 的 `base`。

## 目录结构
```
css-train/
├── packages/
│   └── lottery-app/
│       ├── index.html
│       ├── package.json
│       ├── src/
│       ├── tsconfig.json
│       ├── tsconfig.node.json
│       └── vite.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── .gitignore
```