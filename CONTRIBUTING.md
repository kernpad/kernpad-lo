# Contributing

[English](#english) | [简体中文](#简体中文)

<a id="english"></a>

## Contributing in English

Thank you for improving Kernpad LO.

### Before you start

1. Search existing issues and pull requests.
2. Open a bug report or feature request for substantial changes.
3. Fork the repository and create a focused branch from `main`, such as `fix/mobile-menu` or `feature/card-layout`.
4. Keep unrelated formatting, refactoring, and feature changes out of the same pull request.

### Development guidelines

- Target Halo `>= 2.26.0` and preserve existing template contracts.
- Keep shop features optional and disabled by default.
- Add user-facing strings to both `i18n/default.properties` and `i18n/zh_CN.properties`.
- Do not add global SEO fragments that duplicate metadata already emitted by Halo.
- Use semantic HTML, accessible names, keyboard support, and responsive layouts.
- Keep source CSS and JavaScript readable; minification belongs in packaging.
- Never commit access tokens, personal access tokens, private keys, site configuration exports, or environment files.

### Validation

```bash
python -m pip install PyYAML==6.0.2
python scripts/validate.py
node --check templates/assets/js/main.js
```

For visual changes, also test the affected route in a running Halo instance at desktop and mobile widths. Include screenshots in the pull request when useful.

### Pull requests

- Describe what changed, why, and how it was tested.
- Link the related issue when one exists.
- Include the Halo version and affected routes for rendering fixes.
- Do not bump the theme version unless the pull request intentionally prepares a release.

## 简体中文

感谢你为 Kernpad LO 做出贡献。

### 开始之前

1. 先搜索已有 Issue 和 Pull Request。
2. 较大的改动请先提交问题报告或功能建议。
3. Fork 仓库，并从 `main` 创建单一用途分支，例如 `fix/mobile-menu` 或 `feature/card-layout`。
4. 不要在同一个 Pull Request 中混入无关格式化、重构或功能改动。

### 开发规范

- 支持 Halo `>= 2.26.0`，保持已有模板契约兼容。
- 商城功能必须保持可选且默认关闭。
- 用户可见文案需同时添加到 `i18n/default.properties` 和 `i18n/zh_CN.properties`。
- 不要添加会与 Halo 已输出元数据重复的全局 SEO 片段。
- 使用语义化 HTML、无障碍名称、键盘支持和响应式布局。
- 源码 CSS 和 JavaScript 保持可读，压缩仅用于打包过程。
- 严禁提交访问令牌、PAT、私钥、站点配置导出或环境变量文件。

### 本地校验

```bash
python -m pip install PyYAML==6.0.2
python scripts/validate.py
node --check templates/assets/js/main.js
```

视觉改动还需在运行中的 Halo 实例检查相关路由的桌面端和移动端效果，并在适当情况下为 Pull Request 附上截图。

### Pull Request 要求

- 说明改动内容、原因和验证方式。
- 如果存在关联 Issue，请在描述中链接。
- 渲染修复请注明 Halo 版本和受影响路由。
- 除非 Pull Request 专门用于发布，否则不要修改主题版本号。
