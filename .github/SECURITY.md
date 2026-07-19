# Security Policy

## Supported versions

Inkweft is a pure client-side SPA — there is no server runtime. Security
concerns are limited to what runs in the user's browser.

| Version | Supported |
| ------- | --------- |
| `main`  | ✅        |
| Latest release tag | ✅ |
| Older tags | ❌ (upgrade expected) |

## Reporting a vulnerability

**Please do not file a public GitHub Issue for security problems.**

Instead, open a private advisory:
[github.com/dxer/inkweft/security/advisories/new](https://github.com/dxer/inkweft/security/advisories/new)

Include:
- A clear description of the issue and its impact
- Steps to reproduce (Markdown snippet, browser, OS)
- Suggested fix if you have one

You should receive an initial response within 72 hours. If the report is
accepted, we'll coordinate a disclosure date and credit you in the release
notes.

## Scope

In scope:
- XSS via Markdown rendering (marked / KaTeX / Mermaid output paths)
- Image export pipeline issues that could leak cross-origin data
- Insecure handling of pasted / uploaded content
- Dependency vulnerabilities with a clear path to exploit in this app

Out of scope:
- Self-XSS that requires the victim to paste attacker-controlled content
  into their own editor
- Findings from automated scanners without a working PoC
- "Missing best-practice header X" without an exploitable impact
- Issues in third-party services (Cloudflare, Google Fonts CDN) — report
  directly to those vendors

## Disclosure policy

- Reporter is credited (or kept anonymous on request) in the fix release
- A CVE may be requested for verified high-severity issues
- Coordinated disclosure after a release containing the fix is published
