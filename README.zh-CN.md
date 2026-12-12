# Kernpad LO

[English](README.md)

[![CI](https://github.com/kernpad/kernpad-lo/actions/workflows/ci.yml/badge.svg)](https://github.com/kernpad/kernpad-lo/actions/workflows/ci.yml)
[![Halo](https://img.shields.io/badge/Halo-%3E%3D2.26.0-00ffa3)](https://www.halo.run/)
[![Version](https://img.shields.io/badge/version-1.0.0-6c5cff)](theme.yaml)
[![License](https://img.shields.io/github/license/kernpad/kernpad-lo)](LICENSE)

Kernpad LO 是一款暗色科技感的 [Halo](https://www.halo.run/) 综合主题，集可配置博客首页、作品集、文档版式、内容发现、SEO 元数据和无障碍交互于一体。

![Kernpad LO 首页预览](screenshot.png)

## 功能特性

- 深色、浅色和跟随系统配色，支持自定义强调色、排版、内容宽度和圆角。
- 首页首屏、精选文章、最新文章、分类、站点统计和随机推荐均可配置。
- 文章卡片支持网格、列表和紧凑样式。
- 提供归档、分类与标签索引、作者页、面包屑、相关文章、上一篇/下一篇和文章目录。
- 提供作品集、文档中心、文章打赏、分享、评论和自定义页脚。
- 输出 canonical、Open Graph、Twitter Card 和 JSON-LD，并避免重复 Halo 已管理的 description。
- 响应式导航、语义化地标、键盘友好控件和减少动态效果支持。
- 主题界面及 JavaScript 交互反馈支持中英文消息。
- 可选集成 Search Widget 和兼容 Halo 商城版的商城模板；商城功能默认关闭。

## 环境要求

- Halo `>= 2.26.0`。
- 可选：安装 [Search Widget](https://github.com/halo-sigs/plugin-search-widget) 以增强全站搜索。
- 可选：商城模板需要兼容的 Halo 商城版；普通博客使用无需商城插件。

## 安装主题

### 安装打包产物

1. 从 GitHub Actions 构建产物或已发布的 Release 下载 `kernpad-lo-<version>.zip`。
2. 打开 **Halo 后台 → 外观 → 主题 → 安装主题**。
3. 上传 ZIP，启用 **Kernpad LO**，然后进入主题设置。
4. 配置首页、菜单、页脚、SEO 和可选模块。

请勿直接上传 GitHub 自动生成的 **Source code** 压缩包；它包含开发文件，不是可安装的主题包。

### 从源码打包

```bash
git clone https://github.com/kernpad/kernpad-lo.git
cd kernpad-lo
mkdir -p dist
zip -r dist/kernpad-lo-1.0.0.zip \
  theme.yaml settings.yaml annotation-setting.yaml i18n templates \
  screenshot.png screenshot-page-about.png screenshot-post-wide.png
```

可安装文件为 `dist/kernpad-lo-1.0.0.zip`。

## 设置说明

Halo 后台按用途提供以下设置分组：

| 分组 | 功能 |
| --- | --- |
| 基础 | Logo、内容宽度、侧栏、分享封面和深色模式 Logo |
| 配色 | 配色模式、主题色、辅助色和自定义 CSS |
| 排版 | 正文字号、行距和圆角 |
| 首页首屏 | 标题、副标题、背景图和按钮 |
| 首页模块 | 模块选择与顺序、置顶文章和卡片样式 |
| 文章侧栏 | 随机文章、最新评论和标签云 |
| 作品集 | 作品卡片内容和链接 |
| 文档中心 | 文档入口和根分类 |
| 文章打赏 | 打赏文案和收款二维码 |
| 文章 | 目录、上一篇/下一篇、相关文章和作者卡片 |
| SEO | 元数据和结构化数据开关 |
| 页脚 | 链接、菜单、独立页面、统计、备案和版权信息 |
| 商城 | 可选商城入口和首页商品，默认关闭 |

## 自定义模板

在 Halo 后台编辑对应内容时，可选择以下模板：

| 内容类型 | 模板文件 | 用途 |
| --- | --- | --- |
| 分类 | `category_documentation.html` | 带侧栏目录的文档分类 |
| 文章 | `post_documentation.html` | 文档文章版式 |
| 文章 | `post_wide.html` | 隐藏侧栏的宽屏阅读版式 |
| 独立页面 | `page_about.html` | 突出标题与正文的关于页面 |
| 独立页面 | `page_links.html` | 友情链接或导航页面 |

文章注解还支持宽屏布局，以及按配置隐藏封面或目录。

## 本地开发

主题运行时使用 Halo Thymeleaf 模板及静态 CSS/JavaScript，无需前端构建。

```bash
python -m pip install PyYAML==6.0.2
python scripts/validate.py
node --check templates/assets/js/main.js
```

CI 会校验主题清单、设置、注解定义、自定义模板引用、中英文键一致性、JavaScript 语法和常见凭据模式，并生成可安装 ZIP 与 SHA-256 校验文件作为构建产物。

```text
kernpad-lo/
├── .github/              # CI 与社区模板
├── i18n/                 # 主题消息
├── scripts/              # 本地校验
├── templates/            # Thymeleaf 模板和静态资源
├── annotation-setting.yaml
├── settings.yaml
├── theme.yaml
└── screenshot*.png
```

## 贡献与支持

- 提交 Pull Request 前请阅读[贡献指南](CONTRIBUTING.md)。
- 使用[问题报告](https://github.com/kernpad/kernpad-lo/issues/new?template=bug_report.yml)或[功能建议](https://github.com/kernpad/kernpad-lo/issues/new?template=feature_request.yml)表单。
- 参与项目请遵守[行为准则](CODE_OF_CONDUCT.md)。
- 安全漏洞请通过 [Security Advisories](https://github.com/kernpad/kernpad-lo/security/advisories/new) 私下报告，详见[安全策略](SECURITY.md)。
- 项目变更记录在[更新日志](CHANGELOG.md)。

## 许可证

Kernpad LO 使用 [GNU GPL v3.0](LICENSE) 许可证。
