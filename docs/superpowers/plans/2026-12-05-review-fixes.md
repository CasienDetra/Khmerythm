# Review Fixes (#3–#18) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native, chosen — user said "working on all issues"). Steps use checkbox (`- [ ]`) syntax.

**Goal:** Close GitHub issues #3–#18 on CasienDetra/Khmerythm, one batch per file group so edits never collide.

**Architecture:** No new modules. Each batch edits files no other batch touches; `src/styles.css` and `index.html` appear in exactly one batch each, so batches run sequentially with a build gate between them.

**Tech Stack:** React 19 + TypeScript + Vite 6, plain CSS (`src/styles.css`), Tailwind utilities in components.

**Spec:** The issue bodies themselves — https://github.com/CasienDetra/Khmerythm/issues/3 … /18. Each task below cites its issue; the issue carries file:line and the exact fix. Do not re-derive fixes.

## Global Constraints

- Working tree carries uncommitted user work (App.tsx, styles.css, Results.tsx, SettingsSidebar.tsx, TimerPanel.tsx, vite.config.ts, package.json, bun.lock, new `src/components/ui/`, `src/hooks/`). Never revert, stage, or commit those files as a whole — only additive edits on top.
- Comment style: C-style block comments only (`/* ... */`), never `//` (`.agents/rules/comment-rules.md`).
- No new dependencies. No new test runner (repo has none) — verification is `npm run build` (tsc -b + vite build) plus direct inspection of `dist` output.
- Each batch ends with: `npm run build` green + one targeted check of the emitted output.
- Do not commit; report batches to the user, who commits.

## Review Focus

- **Cascade order (styles.css batches):** a reduced-motion/`!important`-free override placed before the base rule is a silent no-op — this already bit once on `.settings-sidebar`. After every styles.css change, confirm the override's index in `dist/assets/*.css` is greater than the base rule's.
- **`inert` + React 19:** `src/components/SettingsSidebar.tsx` uses `aria-hidden`; `inert` must be a boolean attribute React 19 accepts, and must not break `overflow-y: auto` scrollability when open.
- **Focus flow after removing the textarea from tab order:** `#text-to-type-container` (`src/App.tsx:544`) must still land typing focus via `focusInput()`; verify by build + code path, not by assumptions.
- **Settings validation must not reject valid stored data:** the only values ever written are the six theme names, `dark|light|system`, booleans, and `volume` 0–1 — validation that rejects these breaks existing users' saved settings.
- **Barrel change must not break imports:** issue #13 has two contradictory options; decision recorded below (Option A), so grep must confirm no file imports the deleted names through the barrel.

## Decisions

- Issue #13 (barrel): **Option A** — shrink to the default export only. Smallest diff, matches current usage (only `src/App.tsx:5` imports the barrel); reversible.
- Issue #9: production does **not** duplicate CSS (verified `dist`); fix is dev-only double load — remove the `<link>`.

---

## Batch 1 — `src/styles.css` + `src/App.tsx` (issues #3, #4, #5, #7, #8, #9)

- [ ] **#3 sidebar:** add `overflow-y: auto` and `height: 100dvh` (keep `100vh` fallback) to `.settings-sidebar` (`src/styles.css:959-975`); add `inert={!open}` next to `aria-hidden={!open}` in `src/components/SettingsSidebar.tsx:32`.
- [ ] **#4 input tab stop:** `tabIndex={-1}` on the textarea (`src/App.tsx:579-590`); add `#text-to-type-container:focus-within` to the focus-visible outline rule (`src/styles.css:91-95`).
- [ ] **#5 contrast:** dark-theme `--muted` darker than `#74757e`; light-theme `--accent` override in `:root[data-theme='light']` (`src/styles.css:38-48`) plus `--accent-foreground` for the tooltip; leave `:root` defaults for dark.
- [ ] **#7 scrollbars:** replace `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` (`src/styles.css:65-80`, `289-296`) with `thin` variants; keep the typing container's track hidden only if it stays overlay-styled — prefer thin everywhere.
- [ ] **#8 topbar:** add `flex-wrap: wrap` to `.topbar` and `.topbar-right` (`src/styles.css:103-145`).
- [ ] **#9 duplication:** delete the stale `.results` block (`src/styles.css:567-579`); delete `<link rel="stylesheet" href="/src/styles.css">` (`index.html:11`) — wait, index.html belongs to Batch 2; do the link removal there.
- [ ] **Gate:** `npm run build` green; check `dist/assets/*.css` contains the focus-within rule, the dvh sidebar rule after its base rule, and exactly one `.results{...}` block source rule set.

## Batch 2 — `index.html` + `src/App.tsx` lang (issues #5-lang, #6, #9-link, #18)

- [ ] **#6:** `<html lang="en">`; add `<meta name="description">`, favicon link (use an existing asset or inline SVG data URI — no new binary), `<noscript>` inside `<body>`; add `lang="km"` to `#text-to-type` (`src/App.tsx:545`), keep the textarea's `lang="km"`.
- [ ] **#9:** remove `index.html:11` stylesheet link (keep `src/main.tsx:3` import).
- [ ] **#18:** preconnect hints for `fonts.googleapis.com` and `fonts.gstatic.com` (`crossorigin`) before the fonts link.
- [ ] **Gate:** `npm run build` green; `dist/index.html` has one stylesheet link, two preconnects, `lang="en"`.

## Batch 3 — components (issues #10, #11, #12)

- [ ] **#10 toggle-switch:** `onLostPointerCapture` handler mirroring `pointerup` minus `swallowClick=true`; `progress.stop()` + `width.stop()` at gesture start; `commit(!checked)` in `onClick`; replace nested ternary at line 53 with `if/else if`.
- [ ] **#11 settings:** validate in `loadSettings` (`src/settings.ts:25-33`) — `keyboardTheme` in the six-name union else `'classic'`, `volume` finite then clamped 0–1 else default, booleans type-checked, `theme` in `dark|light|system` else default; clamp `volume` in `KeyboardProvider` (`src/components/keyboard/context.tsx:77`) as defence in depth; document 0–1 on `KeyboardProps.volume` (`src/components/keyboard/types.ts:16`).
- [ ] **#12 themes:** hex regex guard in `toRgba` (`src/components/keyboard/themes.ts:112-123`); `Object.hasOwn` in `resolveKeyVariant` + `keyCode === undefined` check (line 107-110); `Object.hasOwn` in `toKeyCodes`/`KHMER_LAYOUT` build (`src/components/keyboard/layout.ts`); extract shared key-list constants; drop unused `light` param from `buildKeyVariantOverrides` and document precedence.
- [ ] **Gate:** `npm run build` green.

## Batch 4 — small modules (issues #13, #14, #15, #16, #17)

- [ ] **#13 barrel:** keep only `export { default } from './keyboard'` in `src/components/keyboard/index.ts`; grep repo for the removed names to confirm no import breaks.
- [ ] **#14 khmerTexts:** export `MIN_WORDS`/`MAX_WORDS` from `khmerWords.ts`, call `generateRandomParagraph(randomWordCount)` directly, delete the one-element array wrapper.
- [ ] **#15 cx:** delegate body to `clsx(...parts)` with `ClassValue[]` types (no importer changes).
- [ ] **#16 hook:** one lazily-cached `MediaQueryList` shared by `subscribe`/`getSnapshot`; guard missing `matchMedia` → `false`; `addListener` fallback.
- [ ] **#17 clusters:** widen `BASE` to `[\u1780-\u17B3]`; `KCC_PATTERN.lastIndex = 0` at the top of `clusterKhmerText`.
- [ ] **Gate:** `npm run build` green; final `git diff --stat` review; report per-issue status for user commit.

## Self-review notes

- Every issue #3–#18 maps to exactly one batch; #2 already done (not in plan).
- #9 is split deliberately across its two files (link in Batch 2), recorded in both batches.
- Tests: none written — no test runner exists; adding one is a separate decision the user has not approved (recorded as skipped, not forgotten).
