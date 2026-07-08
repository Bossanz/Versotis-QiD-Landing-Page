# QiD Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone React + TypeScript landing page that faithfully recreates the Versotis QiD platform page.

**Architecture:** Use a Vite React SPA with focused components in `src/App.tsx`, shared content data in `src/content.ts`, and a single responsive stylesheet in `src/styles.css`. The page runs independently from the original Astro site while preserving the visible content hierarchy, language/theme controls, product sections, CTA, and footer.

**Tech Stack:** Vite, React, TypeScript, Vitest, Testing Library, CSS variables.

## Global Constraints

- Workspace is fresh and not a git repository.
- Use React + TypeScript.
- Keep the page standalone and runnable with `npm run dev`.
- Preserve the QiD source page structure and content closely.
- Use remote Versotis asset URLs only where local assets are unavailable.

---

### Task 1: Scaffold And Regression Test

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `src/App.test.tsx`
- Create: `src/test/setup.ts`

**Interfaces:**
- Produces: `App` default export expected by tests and Vite.

- [x] Add project scaffolding and a failing test that expects the QiD hero, product sections, and CTA to render.
- [x] Run `npm test -- --run` and confirm the failure is due to missing implementation.

### Task 2: Content And React Structure

**Files:**
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/content.ts`
- Create: `src/vite-env.d.ts`

**Interfaces:**
- Consumes: test expectations from Task 1.
- Produces: semantic sections and data-driven product rendering.

- [x] Implement typed content for nav, governance pillars, products, footer, and CTA.
- [x] Implement React structure with theme and language state.
- [x] Run tests and confirm content renders.

### Task 3: Visual Design And Responsiveness

**Files:**
- Create: `src/styles.css`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: class names and sections from Task 2.
- Produces: responsive standalone landing page with brand-like visual polish.

- [x] Add CSS variables, responsive layout, hero/product visual panels, motion, focus states, and mobile navigation behavior.
- [x] Run build verification.

### Task 4: Delivery Verification

**Files:**
- Modify: none expected.

**Interfaces:**
- Consumes: complete project.
- Produces: validated commands and local run instructions.

- [x] Run `npm test -- --run`.
- [x] Run `npm run build`.
