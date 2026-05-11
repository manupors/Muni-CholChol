# Municipalidad de Cholchol

Sitio web de la Ilustre Municipalidad de Cholchol.

## Stack

- React 19 + TypeScript
- TanStack Start (SSR + file-based routing)
- Tailwind CSS v4
- Radix UI / shadcn-ui
- Embla Carousel
- React Hook Form + Zod

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploy en Vercel

1. Sube el repo a GitHub.
2. En Vercel: **Add New Project** → importa el repo.
3. Framework Preset: **Other**.
4. Build Command: `npm run build` (auto).
5. Output Directory: dejar vacío (TanStack Start genera `.vercel/output/`).
6. Deploy.

No requiere `vercel.json`.

## Estructura

```
src/
  routes/         # Rutas (file-based)
    __root.tsx    # Layout raíz
    index.tsx     # Home
  components/     # Componentes UI
  styles.css      # Tokens de diseño + Tailwind
```
