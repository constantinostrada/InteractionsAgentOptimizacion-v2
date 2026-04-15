# Components

This directory contains reusable React components for the application.

## Structure

- Create subdirectories for component categories (e.g., `ui/`, `forms/`, `layout/`)
- Each component should have its own directory with:
  - `ComponentName.tsx` - The main component file
  - `ComponentName.module.css` - Component-specific styles (optional)
  - `index.ts` - Export file for clean imports
  - `ComponentName.test.tsx` - Unit tests (when testing is added)

## Example

```
components/
├── ui/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── index.ts
│   └── Card/
│       ├── Card.tsx
│       ├── Card.module.css
│       └── index.ts
└── layout/
    └── Header/
        ├── Header.tsx
        ├── Header.module.css
        └── index.ts
```