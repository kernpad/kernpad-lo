# Kernpad LO

[简体中文](README.zh-CN.md)

[![CI](https://github.com/kernpad/kernpad-lo/actions/workflows/ci.yml/badge.svg)](https://github.com/kernpad/kernpad-lo/actions/workflows/ci.yml)
[![Halo](https://img.shields.io/badge/Halo-%3E%3D2.26.0-00ffa3)](https://www.halo.run/)
[![Version](https://img.shields.io/badge/version-1.0.0-6c5cff)](theme.yaml)
[![License](https://img.shields.io/github/license/kernpad/kernpad-lo)](LICENSE)

Kernpad LO is a dark, technology-inspired theme for [Halo](https://www.halo.run/). It combines a configurable blog homepage, portfolio and documentation layouts, content discovery, SEO metadata, and accessibility-focused interaction in a single theme.

![Kernpad LO homepage preview](screenshot.png)

## Features

- Dark, light, and system color schemes with configurable accent colors, typography, width, and radius.
- Configurable hero, featured posts, latest posts, categories, statistics, and random recommendations on the homepage.
- Grid, list, and compact post card styles.
- Archives, category and tag indexes, author pages, breadcrumbs, related posts, previous/next navigation, and table of contents.
- Portfolio cards, documentation center, rewards, sharing, comments, and customizable footer content.
- Canonical, Open Graph, Twitter Card, and JSON-LD output with Halo-managed description handling.
- Responsive navigation, semantic landmarks, keyboard-friendly controls, and reduced-motion support.
- Chinese and English theme messages, including JavaScript UI feedback.
- Optional Search Widget integration and shop templates for compatible Halo installations; shop features are disabled by default.

## Requirements

- Halo `>= 2.26.0`.
- Optional: [Search Widget](https://github.com/halo-sigs/plugin-search-widget) for enhanced full-site search integration.
- Optional: a compatible Halo shop edition for shop-related templates. No shop plugin is required for normal blog use.

## Installation

### Install a packaged theme

1. Download a `kernpad-lo-<version>.zip` artifact from GitHub Actions or a published release.
2. Open **Halo Console → Appearance → Themes → Install theme**.
3. Upload the ZIP, activate **Kernpad LO**, and open the theme settings.
4. Configure the homepage, menus, footer, SEO, and optional modules.

Do not upload GitHub's automatic **Source code** archive directly; it contains development files and is not the installable theme package.

### Package from source

```bash
git clone https://github.com/kernpad/kernpad-lo.git
cd kernpad-lo
mkdir -p dist
zip -r dist/kernpad-lo-1.0.0.zip \
  theme.yaml settings.yaml annotation-setting.yaml i18n templates \
  screenshot.png screenshot-page-about.png screenshot-post-wide.png
```

The installable package is `dist/kernpad-lo-1.0.0.zip`.

## Configuration

Theme settings are grouped by purpose in Halo Console:

| Group | Purpose |
| --- | --- |
| Basic | Logo, container width, sidebar, share image, and dark-mode logo |
| Color | Color scheme, primary and accent colors, custom CSS |
| Typography | Font size, line height, and radius |
| Hero | Homepage title, subtitle, background, and actions |
| Homepage | Module selection and order, featured post, and card style |
| Sidebar | Random posts, recent comments, and tag cloud |
| Showcase | Portfolio card content and links |
| Documentation | Documentation entry and root category |
| Reward | Reward text and payment QR images |
| Post | Table of contents, previous/next, related posts, and author card |
| SEO | Metadata and structured-data switches |
| Footer | Links, menu, pages, statistics, filing information, and copyright |
| Shop | Optional shop entry and homepage products; disabled by default |

## Custom templates

Select these templates when editing the corresponding content in Halo Console:

| Content type | Template file | Purpose |
| --- | --- | --- |
| Category | `category_documentation.html` | Documentation category with sidebar navigation |
| Post | `post_documentation.html` | Documentation article layout |
| Post | `post_wide.html` | Wide reading layout without the sidebar |
| Single page | `page_about.html` | About page with prominent title and content |
| Single page | `page_links.html` | Links or friends page |

Post annotations also support wide layout and hiding the cover or table of contents where configured.

## Development

The runtime theme uses Halo Thymeleaf templates and static CSS/JavaScript; no frontend build step is required.

```bash
python -m pip install PyYAML==6.0.2
python scripts/validate.py
node --check templates/assets/js/main.js
```

CI validates the manifest, settings, annotation definitions, custom template references, translation key parity, JavaScript syntax, and common credential patterns. It also creates an installable ZIP and SHA-256 checksum as workflow artifacts.

```text
kernpad-lo/
├── .github/              # CI and community templates
├── i18n/                 # Theme messages
├── scripts/              # Local validation
├── templates/            # Thymeleaf templates and static assets
├── annotation-setting.yaml
├── settings.yaml
├── theme.yaml
└── screenshot*.png
```

## Contributing and support

- Read [Contributing](CONTRIBUTING.md) before opening a pull request.
- Use the [bug report](https://github.com/kernpad/kernpad-lo/issues/new?template=bug_report.yml) or [feature request](https://github.com/kernpad/kernpad-lo/issues/new?template=feature_request.yml) form.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Report vulnerabilities privately through [Security Advisories](https://github.com/kernpad/kernpad-lo/security/advisories/new); see [Security Policy](SECURITY.md).
- Changes are recorded in the [Changelog](CHANGELOG.md).

## License

Kernpad LO is licensed under [GNU GPL v3.0](LICENSE).
