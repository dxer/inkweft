## Summary

<!-- 1–3 bullet points describing what this PR changes and why. -->

-

## Type of change

- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds capability)
- [ ] 💥 Breaking change (would cause existing functionality to not work as expected)
- [ ] 🎨 Theme / visual polish
- [ ] 📝 Docs / i18n
- [ ] ♻️ Refactor (no behavior change)
- [ ] ✅ Tests / CI

## Affected area

<!-- Check all that apply. -->

- [ ] Markdown rendering
- [ ] Theme / visual style
- [ ] Export (PNG / JPG / WebP / GIF / ZIP)
- [ ] Thread auto-split / pagination
- [ ] Mermaid diagram
- [ ] KaTeX math
- [ ] Mobile (<768px)
- [ ] Language / i18n (added/updated `src/locales/*.json`)
- [ ] Other

## Test plan

<!-- How did you verify this works? Be specific so a reviewer can reproduce. -->

- [ ] `npm run build` passes locally
- [ ] Manually verified golden path on desktop (≥1024px)
- [ ] Manually verified on mobile viewport (<768px, e.g. iPhone SE 375×667)
- [ ] Light mode + Dark mode both render correctly
- [ ] If UI strings changed: both `zh-CN` and `en-US` locales updated

## Screenshots / recordings

<!-- Drag in before/after screenshots or a screen recording if there's a visual change. -->

## Checklist

- [ ] My code follows the existing style (Tailwind + Radix shadcn pattern)
- [ ] I didn't introduce new dependencies without a clear justification
- [ ] I didn't touch `localStorage` key prefixes (`markdown2pic_*`) — those are backward-compat load-bearing
- [ ] Commit messages are clear and self-explanatory
