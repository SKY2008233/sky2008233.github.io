# 京东物流官网复刻（JDL Logistics Clone）

纯静态网页复刻，仿照京东物流官网首页（https://www.jdl.com/）的版式、配色与内容结构，
不依赖任何框架、构建工具或后端服务，双击 `index.html` 即可打开。

---

## 一、目录结构

```
jdl-website/
├── index.html          # 页面结构
├── css/style.css       # 样式（含响应式，适配 1440 / 1280 / 平板 / 手机）
├── js/main.js          # 交互：服务 Tab 切换、数字滚动、回到顶部、导航高亮、查询提示
└── assets/             # 图片素材（LOGO、首屏背景、服务图标、车辆、解决方案大图等）
```

## 二、本地预览

**方法一（最简单）**：直接双击 `index.html`，用浏览器打开。

**方法二（更接近真实环境）**：在本目录打开命令行，执行

```bash
python -m http.server 8000
```

然后浏览器访问 <http://localhost:8000>

## 三、部署成公网链接（老师可直接打开）

> 以下三种都是**免费**的，任选一种即可，5 分钟内可以完成。

### 方式 A：Cloudflare Pages（推荐，永久免费、国内访问相对稳定）

1. 打开 <https://dash.cloudflare.com/> 注册/登录（邮箱即可，不需要信用卡）。
2. 左侧菜单进入 **Workers 和 Pages** → **创建** → **Pages** → **直接上传（Upload assets）**。
3. 项目名填 `jdl-clone`（或任意英文名），把**整个 `jdl-website` 文件夹**拖进去，点部署。
4. 完成后得到形如 `https://jdl-clone.pages.dev` 的链接，**这就是要提交的网址**。

> 后续想改内容，在同一项目里点「创建新部署」重新上传即可，链接不变。

### 方式 B：Netlify Drop（最简单，拖拽即上传）

1. 打开 <https://app.netlify.com/drop>。
2. 把 `jdl-website` 文件夹直接拖到页面中间。
3. 稍等几秒得到形如 `https://xxxx-xxxx.netlify.app` 的链接（注册免费账号后可长期保留、可改名）。

### 方式 C：GitHub Pages（有 GitHub 账号的话最“正规”）

1. 新建一个公开仓库，例如 `jdl-clone`。
2. 把 `index.html`、`css/`、`js/`、`assets/` 全部上传到仓库根目录。
3. 仓库 **Settings → Pages → Source 选 Deploy from a branch → main / (root) → Save**。
4. 一两分钟后访问 `https://你的用户名.github.io/jdl-clone/`。

## 四、说明

- 页面中的链接、查询按钮、登录等均为**演示用途**，不会真正跳转或请求接口。
- LOGO、图片等素材版权归京东物流所有，本项目仅用于课程作业的界面复刻练习。
- 已验证：Chrome / Edge / Safari 新版均可正常显示；不支持 IE。
