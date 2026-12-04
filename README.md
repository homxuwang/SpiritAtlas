# SpiritAtlas · 灵魂动物图鉴（小红书小工具）

一款面向小红书生态打造的 **Q 版卡通治愈系「精神动物图鉴」** 互动小工具，底层采用 **通用图鉴测试引擎（Universal Atlas Quiz Engine）** 架构设计。

## 核心特性

- **100% 纯前端零外网依赖**：所有题库、12 只 Q 版动物矢量插画、六维匹配算法与 1080×1440 高清 Canvas 卡片渲染均在本地完成，完美适配小红书小工具沙箱环境。
- **治愈系奶油手账风 × 图鉴收藏卡风**：12 只原创 Q 版灵魂动物（治愈系 / 灵巧系 / 酷感系），包含 SSR / SR / R 稀有度徽章与本地图鉴解锁进度。
- **内置小红书传播钩子**：
  - 3:4 黄金竖屏比例（1080×1440）高清 PNG 收藏卡一键生成与保存
  - 多模板小红书晒图文案（含热门话题标签）一键切换与复制
  - 最合拍灵魂 / 最佳互补 / 最像闺蜜三类社交匹配入口
- **平台能力桥接层**：通过 `src/platform/bridge.ts` 抽象本地存储、震动反馈、剪贴板与发笔记能力，在小红书容器内自动优先调用 `window.xhs` API，在浏览器中无缝回退至标准 Web API。

## 通用图鉴测试引擎架构（5 层解耦）

```text
src/
├── engine/
│   ├── types.ts          # 主题 / 题库 / 维度 / 角色档案 / 卡片模板类型定义
│   ├── matcher.ts        # 六维向量归一化 + 欧氏/曼哈顿混合匹配引擎
│   ├── cardRenderer.ts   # 1080×1440 (3:4) 高清图鉴卡 Canvas 渲染器
│   └── storage.ts        # 按主题隔离的本地存档与图鉴解锁状态管理
├── platform/
│   └── bridge.ts         # 小红书小工具容器 / Web 平台桥接层
├── assets/
│   └── animals.ts        # 12 只 Q 版卡通动物离线 SVG 插画
├── themes/
│   ├── registry.ts       # 多主题注册中心
│   └── spirit-animals/   # 《灵魂动物图鉴》主题配置（6 维度 × 10 题 × 12 动物）
├── components/           # AnimalAvatar, RarityBadge, TraitBars, CardExportModal, Toast
└── pages/                # HomePage, QuizPage, AnalyzingPage, ResultPage, AtlasPage
```

### 如何横向扩展新主题（如《古代身份图鉴》《人生属性图鉴》）

1. 在 `src/themes/<new-theme>/index.ts` 中新增一份符合 `ThemeConfig` 接口的配置（定义维度、题库、角色档案与卡片模板）。
2. 在 `src/themes/registry.ts` 中注册该主题并切换 `DEFAULT_THEME_ID`。
3. 无需改动答题页、匹配算法、结果页、图鉴墙与 Canvas 导出器即可直接复用。

## 本地运行

```bash
npm install
npm run dev
```

生产构建与代码检查：

```bash
npm run lint
npm run build
```
