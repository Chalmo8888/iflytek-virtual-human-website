# 科大讯飞虚拟人独立站

基于 Next.js 14 + TypeScript + Tailwind CSS 构建的AI虚拟人解决方案官网。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **部署**: Vercel / 其他 Node.js 平台

## 项目结构

```
app/
├── components/          # 通用组件
│   ├── Header.tsx      # 顶部导航
│   ├── Footer.tsx      # 底部信息
│   └── Section.tsx     # 通用区块容器
├── products/           # 产品与能力页面
├── solutions/          # 行业解决方案页面
├── cases/              # 成功案例页面
├── tech/               # 技术与生态页面
├── contact/            # 联系我们页面
├── globals.css         # 全局样式
├── layout.tsx          # 根布局
└── page.tsx            # 首页
```

## 页面说明

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | Hero区 + 四大能力 + 行业覆盖 + 案例 + 技术标准 |
| `/products` | 产品与能力 | 虚拟人定制、虚拟主播、交互系统、AI能力底座 |
| `/solutions` | 行业解决方案 | 政务、金融、文旅、教育、媒体、企业服务 |
| `/cases` | 成功案例 | 标杆客户案例展示 |
| `/tech` | 技术与生态 | 核心技术、里程碑、资质认证、合作伙伴 |
| `/contact` | 联系我们 | 咨询表单、联系方式 |

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm run start
```

## 设计风格

- **色调**: 深色科技风 (Dark theme)
- **主色**: 深蓝/深灰背景
- **强调色**: 青色 (#00f5d4) / 蓝色 (#00bbf9) / 紫色 (#9b5de5)
- **字体**: Noto Sans SC (中文) + Outfit (英文/数字)

## 自定义配置

### 修改品牌色

编辑 `tailwind.config.ts` 中的 `colors` 配置：

```ts
colors: {
  accent: {
    cyan: '#00f5d4',
    blue: '#00bbf9',
    purple: '#9b5de5',
  },
  // ...
}
```

### 修改公司信息

- Header Logo: `app/components/Header.tsx`
- Footer 信息: `app/components/Footer.tsx`
- 联系方式: `app/contact/page.tsx`

## 部署到 Vercel

### 方式一：通过 GitHub 部署（推荐）

1. 将代码推送到 GitHub 仓库
2. 访问 [vercel.com](https://vercel.com)，使用 GitHub 登录
3. 点击 "Add New Project" → 选择你的仓库
4. Vercel 会自动识别 Next.js 项目，直接点击 "Deploy"
5. 等待部署完成，获得你的网站地址（如 `xxx.vercel.app`）

### 方式二：通过 Vercel CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录 Vercel
vercel login

# 部署（首次会引导你创建项目）
vercel

# 部署到生产环境
vercel --prod
```

### 方式三：直接拖拽部署

1. 运行 `npm run build` 构建项目
2. 访问 [vercel.com/new](https://vercel.com/new)
3. 将整个项目文件夹拖拽到页面上
4. 等待部署完成

### 自定义域名

部署完成后，在 Vercel 项目设置中：
1. 进入 Settings → Domains
2. 添加你的自定义域名
3. 按照提示配置 DNS 记录

## 其他部署平台

### Netlify

```bash
npm run build
# 部署 .next/ 目录
```

### 自托管

```bash
npm run build
npm run start
# 默认运行在 http://localhost:3000
```

## 许可证

MIT License
