# 凯星物流 (Kaixing Logistics) - 官方网站

这是一个为凯星物流定制的现代化响应式落地页（Landing Page）。项目基于 React + Vite 构建，采用 Tailwind CSS 进行样式设计，并集成了 EmailJS 实现无后端邮件发送功能。

## ✨ 功能特性

*   **现代化设计**: 采用高端大气的 UI 设计，包含平滑滚动、微交互和动画效果。
*   **完全响应式**: 完美适配桌面端、平板和移动端设备。
*   **业务展示**: 包含英雄区（Hero）、服务介绍、专业优势、解决方案等核心板块。
*   **在线咨询**: 集成 EmailJS，用户提交表单后直接发送邮件到管理员邮箱，无需后端服务器。
*   **自动化部署**: 配置了 GitHub Actions，推送到 `main` 分支即可自动部署到阿里云服务器。

## 🛠 技术栈

*   **核心框架**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **样式库**: [Tailwind CSS](https://tailwindcss.com/)
*   **图标库**: [Lucide React](https://lucide.dev/)
*   **状态管理**: [Zustand](https://github.com/pmndrs/zustand)
*   **邮件服务**: [EmailJS](https://www.emailjs.com/)
*   **动画**: Framer Motion (可选/已集成基础动画)

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/AllenLiu8888/kxwl-landingpage.git
cd kxwl-landingpage
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```
访问 `http://localhost:5173` 查看效果。

### 4. 构建生产版本

```bash
npm run build
```
构建后的文件位于 `dist` 目录。

## 📧 邮件功能配置

本项目使用 **EmailJS** 发送邮件。如果您 fork 了本项目，需要修改 `src/components/Contact.jsx` 中的配置：

```javascript
emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, {
  publicKey: 'YOUR_PUBLIC_KEY',
})
```

## 🚢 部署指南

本项目支持多种部署方式：

1.  **自动化部署 (推荐)**:
    *   本项目已配置 GitHub Actions (`.github/workflows/deploy.yml`)。
    *   只需在 GitHub 仓库设置 Secrets (`SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY`)。
    *   详细指南请查看: [CICD_GUIDE.md](./CICD_GUIDE.md)

2.  **手动部署**:
    *   运行 `npm run build`。
    *   将 `dist` 目录上传到服务器 Nginx 目录。
    *   详细指南请查看: [DEPLOY.md](./DEPLOY.md)

## 📂 目录结构

```
├── src/
│   ├── components/      # 页面组件 (Navbar, Hero, Contact 等)
│   ├── store/           # Zustand 状态管理
│   ├── App.jsx          # 主应用入口
│   ├── index.css        # 全局样式 (Tailwind 指令)
│   └── main.jsx         # 渲染入口
├── .github/workflows/   # GitHub Actions 部署脚本
├── CICD_GUIDE.md        # 自动化部署说明
├── DEPLOY.md            # 手动部署说明
└── tailwind.config.js   # Tailwind 配置
```
