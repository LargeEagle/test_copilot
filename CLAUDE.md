# CLAUDE.md

## 语言規則
- 所有項目內溝通必須使用繁體中文
- 檔案內容盡量使用繁體中文（程式碼檔名及技術術語除外）
- 文件註釋應使用繁體中文書寫

## 文档要求
请首先阅读 /DOCS 目录中的文件，并按照其中的指导进行操作。

此文件为 Claude Code (claude.ai/code) 提供在本仓库中工作的指导。

## 开发命令
- `npm install` - 安装依赖项
- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本（如果可用）
- `npm test` - 运行测试套件（如果已配置）

## 代码架构
这是一个最小化的 React + Vite 店铺项目，包含：
1. 单页应用结构
2. 路由：产品列表 (`/`)、产品详情 (`/product/:id`)、购物车页面 (`/cart` 使用 localStorage)
3. 种子数据在 `src/seed/products.js`
4. 主入口点位于 `src/main.jsx`
5. 通过 `src/styles.css` 管理样式，使用 Tailwind 指令
6. 明暗模式切换器，保留首选项
7. 预配置的 ColorModeScript for Chakra UI

## 注意事项
- 该项目似乎使用 Chakra UI 和 Tailwind CSS 进行样式设计
- 在 README.md 中未发现明确的测试配置
- 开发命令在 package.json 脚本中定义