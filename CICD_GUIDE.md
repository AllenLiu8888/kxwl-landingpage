# 自动化部署指南 (GitHub Actions)

您可以将项目托管在 GitHub 上，并配置 "GitHub Actions" 来实现自动部署。
**不需要使用 Docker**。对于静态网站，直接构建并复制文件是最简单高效的方式。

## 1. 创建 GitHub 仓库

1.  登录 GitHub，创建一个新仓库（例如 `xkwl-landing-page`）。
2.  在本地项目根目录下初始化 Git 并推送到 GitHub：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/xkwl-landing-page.git
git push -u origin main
```

## 2. 配置 GitHub Secrets

为了让 GitHub 能连接到您的服务器，您需要配置 "Secrets"（保密变量）。

1.  进入 GitHub 仓库页面。
2.  点击 **Settings** > **Secrets and variables** > **Actions**。
3.  点击 **New repository secret**，添加以下三个变量：zheg 

| Name | Value (值) | 说明 |
| :--- | :--- | :--- |
| `SERVER_HOST` | `8.141.117.241` | 您的服务器 IP |
| `SERVER_USER` | `ubuntu` | 登录用户名 |
| `SERVER_SSH_KEY` | (您的私钥内容) | 打开本地的 `AliCloud.pem` 文件，复制**全部内容**（包括 `-----BEGIN...` 和 `-----END...`）粘贴进去。 |

## 3. 自动部署

配置完成后：

*   **自动触发**：每次您向 `main` 分支推送代码 (`git push`)，GitHub Actions 就会自动开始构建并部署。
*   **手动触发**：您也可以在 GitHub 仓库的 **Actions** 标签页中，手动点击运行工作流。

## 4. 工作流原理

我在 `.github/workflows/deploy.yml` 中为您写好的脚本会做以下事情：

1.  **Checkout**: 下载您的代码。
2.  **Build**: 运行 `npm install` 和 `npm run build` 生成静态文件。
3.  **SCP**: 将生成的 `dist` 文件夹上传到服务器的临时目录。
4.  **SSH**: 登录服务器，将文件移动到 `/var/www/xkwl`，并重载 Nginx。
