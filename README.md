# Watch Party — sitio oficial

Página sencilla para presentar Watch Party, explicar cómo instalar el addon de Stremio
y publicar los instaladores.

Proyecto **independiente**: no importa código, configuración ni historial de la
aplicación. Solo consume los enlaces que se configuren aquí.

## Stack

- [Astro](https://astro.build) 7 + TypeScript. HTML estático, sin backend.
- CSS propio. Sin cookies, sin analítica y sin servicios externos.
- Despliegue estático en Vercel (`vercel.json` incluido).

## Comandos

```bash
npm install
npm run dev      # desarrollo en http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
npm run check    # astro check
npm run og       # regenera public/og.png y apple-touch-icon.png
```

## Estructura

```
src/
├─ content/site.ts        # textos de la página (español de México)
├─ data/site.ts           # nombre, correo y URL de alta
├─ data/downloads.ts      # plataformas, versiones, URLs y disponibilidad
├─ layouts/Base.astro     # head, SEO, Open Graph
├─ components/            # nav, hero, qué hace, addon, descargas, footer
└─ pages/index.astro
```

## Configurar

### Alta de usuarios

En `src/data/site.ts`:

```ts
export const site = {
  name: 'Watch Party',
  email: 'hola@watch-party.example',
  signupUrl: 'https://…/cuenta',
} as const;
```

Es la página donde cada persona crea su usuario. **No** es el manifest del addon: el enlace
del addon es privado, distinto por usuario, y se copia desde el panel después de vincular
Stremio. Mientras `signupUrl` esté vacía o no empiece por `http(s)://`, la tarjeta de alta
muestra «Próximamente» y no pinta un enlace roto.

La sala **se crea desde Stremio** al empezar la reproducción; la app solo se usa para
entrar con el código.

### Descargas

En `src/data/downloads.ts`. Una tarjeta solo muestra el botón si `availability` es
`available` **y** existe `url`:

```ts
{
  platform: 'android-tv',
  availability: 'available',
  version: '1.0.0',
  installer: 'apk',
  url: '/media/watch-party-android-tv-1.0.0.apk',
  size: '48 MB',
}
```

Los instaladores pueden ir en `public/media/` o en una URL externa (por ejemplo,
GitHub Releases). La tarjeta muestra el formato y la versión cuando existen.

### Dominio y marca

- Cambia `SITE` en `astro.config.mjs` (canonical, Open Graph, sitemap y robots).
- Colores en `src/styles/tokens.css`; logo en `src/components/Logo.astro` y
  `public/favicon.svg`; correo en `src/data/site.ts`.
- Textos en `src/content/site.ts`.

## Despliegue en Vercel

1. Sube este repositorio a GitHub (independiente del repo de la app).
2. En Vercel: **Add New → Project** e importa el repo.
3. Framework preset: **Astro**. Build: `npm run build`. Output: `dist`.
4. Añade el dominio y actualiza `SITE` antes del build final.

No hay variables de entorno ni backend.

## Licencia

Proyecto privado. Todos los derechos reservados.
