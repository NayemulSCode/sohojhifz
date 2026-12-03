# ADR-0001: Build the app as a static Vite + React site with no backend

**Status:** Accepted
**Date:** 2026-12-03
**Deciders:** Dev Saheb

## Context

The content (a curated set of Qur'anic passages with transliteration, two
translations, and recitation) is essentially read-only and changes only when the
author edits it. The author wants to "update it day by day" by editing content
directly, with no server to operate, and host it cheaply (static hosting such as
cPanel, GitHub Pages, Netlify, or Vercel). Accuracy of the Arabic matters more
than dynamic features.

## Decision

Build a **static single-page app with Vite + React 18**. Ship all verse content
as a static JSON file bundled at build time. Stream recitation audio from a
public per-ayah CDN (everyayah.com). No backend, database, or API.

## Options Considered

### Option A: Static Vite + React (chosen)
| Dimension | Assessment |
|-----------|------------|
| Complexity | Low — one build step, static output |
| Cost | ~Free static hosting |
| Scalability | CDN-level; nothing to scale server-side |
| Team familiarity | High (author works in React/Next daily) |

**Pros:** trivial hosting; content edits are a one-file change + rebuild;
component model keeps the audio/UI logic clean; fast first load.
**Cons:** no server-side search or analytics without extra tooling; audio depends
on a third party.

### Option B: Next.js (SSR/SSG)
**Pros:** routing, SEO per-surah pages, future API routes.
**Cons:** more framework than this needs; SSR server or platform lock-in for
features we don't require. Overkill for static content.

### Option C: Plain single HTML file (the current prototype)
**Pros:** zero build, one file.
**Cons:** doesn't scale as features grow; content and markup are entangled;
harder to maintain "day by day." (This ADR supersedes that approach.)

## Trade-off Analysis

The decisive forces are **low operational burden** and **easy daily content
edits**. A static SPA gives both: content lives in `surahs.json`, logic in small
components. Next.js would add value only if we needed per-surah URLs/SEO or a
backend — neither is required now. If SEO per passage becomes a goal, revisit
with a migration to Next static export (low effort from this structure).

## Consequences

- **Easier:** hosting, editing content, reasoning about state (no server).
- **Harder:** anything needing a server (search index, user data, analytics)
  will need a static-friendly add-on (e.g. client-side search, a serverless
  function) later.
- **Revisit when:** audio reliability becomes a problem (self-host or cache), or
  per-passage SEO/routing is wanted.

## Action Items

1. [x] Scaffold Vite + React, move content to `surahs.json`.
2. [x] Verify Arabic against an authoritative Uthmani source at import.
3. [ ] Add deploy config for the chosen host (GitHub Pages / Netlify).
4. [ ] Decide on offline audio strategy (ADR-0002 if we self-host/cache).
