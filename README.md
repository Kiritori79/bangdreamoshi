# BanG Dream! 喜好表生成器

一个用于制作 BanG Dream 乐队成员选择喜好表的可视化网页工具。为每个乐队选择你最喜欢的成员，一键进入截图模式分享你的喜好表。

## 功能

- 3×4 网格展示 12 个乐队（手机一屏截图尺寸）
- 点击卡片选择成员，使用本地 `public/members/` 文件夹中的图片
- 点击 **导出图片** 自动下载 PNG 喜好表
- 页面底部署名：制表人 雾鸟kiritori

## 放入成员图片

请把公式照放到 `public/members/` 对应乐队文件夹中，命名示例：

```
public/members/poppinparty/户山香澄.png
public/members/roselia/凑友希那.png
```

大标题图片放到 `public/assets/title.png`（替换页面顶部 BanG Dream 标题）。

详细说明见 `public/members/README.md` 与 `public/assets/README.md`。修改乐队/成员请编辑 `src/data/bands.ts`。

## 技术栈

- React 19 + Vite 6 + TypeScript
- 纯前端，无需后端

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`

## 构建

```bash
npm run build
npm run preview
```

## 项目结构

```
src/
├── components/
│   ├── BandCard.tsx       # 单个乐队卡片
│   ├── BandGrid.tsx       # 3×4 网格布局
│   └── MemberDropdown.tsx # 成员选择下拉菜单
├── data/
│   └── bands.ts           # 乐队与成员数据
├── types.ts
├── App.tsx
└── main.tsx
```

## 扩展数据

在 `src/data/bands.ts` 中修改乐队与成员，图片文件夹名与 `id` 字段一致，图片文件名与成员 `name` 一致。
