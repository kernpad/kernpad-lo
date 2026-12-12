from pathlib import Path
import re
import sys

import yaml


ROOT = Path(__file__).resolve().parents[1]
errors = []


def require(condition, message):
    if not condition:
        errors.append(message)


def load_yaml(name, multiple=False):
    try:
        content = (ROOT / name).read_text(encoding="utf-8")
        return list(yaml.safe_load_all(content)) if multiple else yaml.safe_load(content)
    except (OSError, yaml.YAMLError) as exc:
        errors.append(f"{name}: {exc}")
        return [] if multiple else {}


def properties_keys(path):
    keys = set()
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith(("#", "!")):
            continue
        match = re.match(r"([^:=\s]+)\s*[:=]", line)
        if match:
            keys.add(match.group(1))
    return keys


for name in (
    "theme.yaml",
    "settings.yaml",
    "annotation-setting.yaml",
    "README.md",
    "README.zh-CN.md",
    "LICENSE",
    "templates/layout.html",
    "templates/index.html",
    "templates/assets/css/style.css",
    "templates/assets/js/main.js",
    "screenshot.png",
):
    require((ROOT / name).is_file(), f"Missing required file: {name}")

theme = load_yaml("theme.yaml")
settings = load_yaml("settings.yaml")
load_yaml("annotation-setting.yaml", multiple=True)

spec = theme.get("spec", {})
require(theme.get("kind") == "Theme", "theme.yaml kind must be Theme")
require(theme.get("metadata", {}).get("name") == "kernpad-lo", "Unexpected theme name")
require(
    re.fullmatch(r"\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?", str(spec.get("version", ""))) is not None,
    "spec.version must be a semantic version",
)
require(spec.get("requires") == ">=2.26.0", "Unexpected Halo version requirement")
require(spec.get("repo") == "https://github.com/kernpad/kernpad-lo", "Missing canonical repository URL")

forms = settings.get("spec", {}).get("forms", [])
group_ids = [form.get("group") for form in forms]
require(all(group_ids), "Every settings form must have a group id")
require(len(group_ids) == len(set(group_ids)), "Settings group ids must be unique")

template_count = 0
for entries in (spec.get("customTemplates") or {}).values():
    for entry in entries:
        template_count += 1
        template_name = entry.get("file", "")
        require((ROOT / "templates" / template_name).is_file(), f"Missing custom template: {template_name}")
        screenshot = entry.get("screenshot", "")
        if screenshot:
            require((ROOT / screenshot.lstrip("/")).is_file(), f"Missing template screenshot: {screenshot}")

translations = {}
for name in ("default.properties", "zh_CN.properties"):
    path = ROOT / "i18n" / name
    require(path.is_file(), f"Missing translation file: {name}")
    if path.is_file():
        translations[name] = properties_keys(path)
if len(translations) == 2:
    default_keys = translations["default.properties"]
    chinese_keys = translations["zh_CN.properties"]
    for key in sorted(default_keys - chinese_keys):
        errors.append(f"Missing zh_CN translation key: {key}")
    for key in sorted(chinese_keys - default_keys):
        errors.append(f"Missing default translation key: {key}")

secret_patterns = {
    "Halo personal access token": re.compile(r"\bpat_[A-Za-z0-9_-]{16,}\b"),
    "GitHub token": re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b"),
    "Private key": re.compile(r"-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----"),
}
text_suffixes = {".css", ".html", ".js", ".json", ".md", ".properties", ".py", ".sh", ".txt", ".yaml", ".yml"}
for path in ROOT.rglob("*"):
    if not path.is_file() or any(part in {".git", "dist", "__pycache__"} for part in path.parts):
        continue
    if path.suffix not in text_suffixes and path.name not in {".editorconfig", ".gitattributes", ".gitignore"}:
        continue
    content = path.read_text(encoding="utf-8", errors="ignore")
    for label, pattern in secret_patterns.items():
        if pattern.search(content):
            errors.append(f"Possible {label} in {path.relative_to(ROOT)}")

if errors:
    print("Validation failed:", file=sys.stderr)
    for error in errors:
        print(f"- {error}", file=sys.stderr)
    raise SystemExit(1)

translation_count = len(translations.get("default.properties", set()))
print(
    f"Validated Kernpad LO {spec['version']}: "
    f"{len(forms)} settings groups, {template_count} custom templates, "
    f"{translation_count} shared translation keys; no common credential patterns found."
)
