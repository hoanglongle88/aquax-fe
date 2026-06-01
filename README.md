# AquaX Web

React Vite TypeScript app configured with:

- Ant Design
- TailwindCSS
- React Query
- Axios
- React Router Data Router
- Redux Toolkit
- Lucide React

## Structure

```text
src/
├── assets/
├── core/
├── pages/
├── main.scss
├── main.tsx
└── router.tsx
```

Use `@app/*` for imports from `src`.

```ts
import { appConfig } from '@app/core/config'
import { NotFound } from '@app/pages'
```

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Environment

Axios reads `VITE_API_BASE_URL` when it is provided. Without it, requests use the app origin.

```bash
VITE_API_BASE_URL=http://localhost:3000
```

## Mock Login

Backend chưa sẵn sàng nên auth flow đang dùng mock JWT.

```text
Email: admin@aquax.vn
Password: admin123
```

## Documentation

- Architecture: `../docs/architecture/web-architecture.md`
- Feature workflow: `../docs/workflows/web-feature-workflow.md`
- Coding conventions: `../docs/conventions/web-coding-conventions.md`
- Anti-patterns: `../docs/rules/web-anti-patterns.md`
