# Houselights — sitio oficial

Página sencilla para presentar Houselights, explicar cómo instalar el addon de Stremio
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
├─ data/site.ts         # nombre, correo, alta y entrada web
├─ data/platforms.ts    # plataformas, versiones, requisitos, descargas y guías
├─ data/complement.ts   # HL Reacciones (sin file.url no hay botón)
├─ data/faq.ts          # preguntas frecuentes
├─ components/ · pages/ (index, instalar, 404)
└─ scripts/tabs.ts      # pestañas accesibles
```

Para publicar una versión nueva: copia el archivo a `public/downloads/`, actualiza `file` en
`src/data/platforms.ts`, y en `vercel.json` el redireccionamiento `/apk` y sus cabeceras.
Revisa también el aviso `oldBuild` cuando los instaladores incluyan reacciones.

### Instaladores publicados

| Archivo | Plataformas | Versión | Tamaño |
| --- | --- | --- | --- |
| `watch-party-android-0.2.0.apk` | Android TV, Fire TV y Móvil (Android 7+) | 0.2.0 | 7.9 MB |
| `watch-party-macos-0.1.0-arm64.dmg` | Mac OS con Apple Silicon | 0.1.0 | 33 MB |

SHA-256:

```
3bb217a16ad991f4bf89bdc1f18bd9b3f5e42b07c96c9cf624a2f4e1779aa915  watch-party-android-0.2.0.apk
67485a2974c8b83a381170bce0e3117412f9c4e5b224ab6f40b0b091cdd388df  watch-party-macos-0.1.0-arm64.dmg
```

Se generaron desde el repo de la app sin modificarlo:

```bash
# APK (el mismo binario detecta TV, Fire TV y móvil)
cd ../stremio-room-mac/android && ANDROID_HOME=$HOME/Library/Android/sdk ./gradlew assembleRelease

# .app de macOS (requiere libmpv: brew install mpv dylibbundler)
cd ../stremio-room-mac/web/apps/desktop && PATH=/opt/homebrew/bin:$PATH npx tauri build --bundles app
# Embebe libmpv y sus dependencias para que funcione en Macs sin mpv:
dylibbundler -od -b -x "src-tauri/target/release/bundle/macos/Watch Party.app/Contents/MacOS/watch-party-desktop" \
  -d "src-tauri/target/release/bundle/macos/Watch Party.app/Contents/Frameworks" \
  -p @executable_path/../Frameworks
codesign --force --deep --sign - "src-tauri/target/release/bundle/macos/Watch Party.app"
# DMG con el .app y un acceso a /Applications
hdiutil create -volname "Watch Party" -srcfolder <carpeta-preparada> -ov -format UDZO Watch-Party.dmg
```

La app de Mac va **sin firma de Apple**: la primera vez hay que abrirla con clic derecho →
Abrir. Android se firma con la clave de depuración, así que el sistema pedirá permitir
orígenes desconocidos al instalar el APK.

### Dominio y marca

- En Vercel el dominio se detecta solo; con dominio propio define `SITE_URL`.
- Colores y fuente en `src/styles/tokens.css` (los mismos que las apps).

## Despliegue en Vercel

1. Sube este repositorio a GitHub (independiente del repo de la app).
2. En Vercel: **Add New → Project** e importa el repo.
3. Framework preset: **Astro**. Build: `npm run build`. Output: `dist`.
4. Añade el dominio y actualiza `SITE` antes del build final.

No hay backend ni secretos.

## Licencia

Proyecto privado. Todos los derechos reservados.
