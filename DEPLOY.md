# 详细部署指南 (Detailed Deployment Guide)

以下是针对您环境的详细操作步骤。

**服务器信息:**
- IP: `8.141.117.241`
- 用户: `ubuntu`
- 密钥: `~/AliCloud.pem`

---

## 第一部分：本地操作 (Local Machine)

在您的 Mac 终端中执行以下步骤：

### 1. 构建项目
确保您在项目根目录下：
```bash
cd /Users/allen/workspace/xkwl/landingPage
npm run build
```
*这会在项目目录下生成一个 `dist` 文件夹。*

### 2. 上传文件到服务器
我们将 `dist` 文件夹的内容上传到服务器的 `~` (home) 目录下的 `xkwl-temp` 文件夹中。
(直接上传到 `/var/www` 通常需要权限，所以先传到 home 目录)

```bash
# 确保在项目根目录执行
scp -i ~/AliCloud.pem -r dist ubuntu@8.141.117.241:~/xkwl-temp
```

---

## 第二部分：服务器操作 (Server)

### 1. 登录服务器
在新的终端窗口或继续在本地终端执行：
```bash
ssh -i ~/AliCloud.pem ubuntu@8.141.117.241
```

### 2. 安装 Nginx (如果尚未安装)
```bash
sudo apt update
sudo apt install nginx -y
```

### 3. 部署文件
将文件从临时目录移动到 Web 服务器目录 (`/var/www/xkwl`)。

```bash
# 创建目录
sudo mkdir -p /var/www/xkwl

# 移动文件
sudo cp -r ~/xkwl-temp/* /var/www/xkwl/

# 设置权限
sudo chown -R www-data:www-data /var/www/xkwl
sudo chmod -R 755 /var/www/xkwl
```

### 4. 配置 Nginx
创建一个新的配置文件：

```bash
sudo nano /etc/nginx/sites-available/xkwl
```

**将以下内容粘贴进去：**

```nginx
server {
    listen 80;
    server_name 8.141.117.241; # 如果有域名，请替换为域名

    root /var/www/xkwl;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 开启 Gzip 压缩
    gzip on;
    gzip_min_length 1k;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/javascript application/json application/javascript application/x-javascript application/xml;
    gzip_vary on;
}
```

按 `Ctrl + O` 保存，按 `Enter` 确认，然后按 `Ctrl + X` 退出。

### 5. 启用配置并重启
```bash
# 启用站点 (创建软链接)
sudo ln -s /etc/nginx/sites-available/xkwl /etc/nginx/sites-enabled/

# 删除默认配置 (可选，如果默认配置占用了80端口)
sudo rm /etc/nginx/sites-enabled/default

# 测试配置是否正确
sudo nginx -t

# 如果显示 successful，重启 Nginx
sudo systemctl restart nginx
```

### 6. 验证
打开浏览器访问：http://8.141.117.241
