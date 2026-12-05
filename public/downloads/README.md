# Descargas

Instaladores servidos por la web y declarados en `src/data/downloads.ts`.

| Archivo | Plataformas | Versión | Tamaño |
| --- | --- | --- | --- |
| `watch-party-android-0.2.0.apk` | Android TV, Fire TV y Móvil (Android 7+) | 0.2.0 | 7.9 MB |
| `watch-party-macos-0.1.0-arm64.dmg` | Mac OS con Apple Silicon | 0.1.0 | 33 MB |

Al publicar una versión nueva:

1. Copia el archivo aquí con nombre `watch-party-<plataforma>-<versión>`.
2. Actualiza `url`, `version` y `size` en `src/data/downloads.ts`.
3. Añade su tipo MIME y `Content-Disposition` en `vercel.json`.

El APK va firmado con la clave de depuración de Android. La app de Mac va firmada
ad-hoc (sin notarizar): la primera vez se abre con clic derecho → Abrir.
