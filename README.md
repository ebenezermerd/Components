# Orion Components Library

Shadcn-inspired, modular UI component collection built with React + TypeScript + Tailwind.

Each showcased component has:

- Live preview
- Toggleable code view
- Copy code action

The goal is to provide organized, reusable component sets that can be copied and adapted quickly across projects.

## Included Collections

- Upload Components
  - Drag-and-drop upload box with click-to-upload fallback.
- Authentication
  - Sign In card
  - Sign Up card
- Action Surfaces
  - Action menu
  - Account menu
  - Confirm action dialog

## Tech Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- Radix UI primitives
- class-variance-authority / clsx / tailwind-merge
- Lucide icons

## Project Structure

```txt
src/
  components/
    showcase/
      component-collection-section.tsx
      component-showcase-card.tsx
    ui/
      ...shadcn-style primitives
  modules/
    auth/
    dialogs/
    menus/
    upload/
    collections.tsx
    component-snippets.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Build + Lint

```bash
npm run lint
npm run build
```
