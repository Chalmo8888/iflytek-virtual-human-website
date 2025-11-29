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

## 部署

### Vercel (推荐)

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

### 其他平台

```bash
npm run build
# 输出目录: .next/
```

## 许可证

MIT License
