/**
 * Configuración central de descargas.
 *
 * Regla: una tarjeta solo muestra enlace si `availability === 'available'` y `url` existe.
 * Si falta cualquiera de los dos, se muestra «Próximamente» y no se renderiza un enlace roto.
 *
 * Para publicar una versión, completa los campos y cambia `availability`:
 *
 *   {
 *     platform: 'android-tv',
 *     availability: 'available',
 *     version: '1.0.0',
 *     installer: 'apk',
 *     url: '/downloads/watch-party-android-tv-1.0.0.apk',
 *     size: '48 MB',
 *   }
 *
 * Los archivos pueden servirse desde `public/downloads/` o desde una URL externa.
 */

export type PlatformId = 'android-tv' | 'android' | 'fire-tv' | 'macos';

export type InstallerType = 'apk' | 'dmg' | 'msi' | 'zip' | 'appimage';

export type Availability = 'available' | 'coming-soon';

export interface Download {
  platform: PlatformId;
  availability: Availability;
  version?: string;
  installer?: InstallerType;
  url?: string;
  size?: string;
}

export const downloads: Download[] = [
  {
    platform: 'android-tv',
    availability: 'available',
    version: '0.2.0',
    installer: 'apk',
    url: '/downloads/watch-party-android-0.2.0.apk',
    size: '7.9 MB',
  },
  {
    platform: 'fire-tv',
    availability: 'available',
    version: '0.2.0',
    installer: 'apk',
    url: '/downloads/watch-party-android-0.2.0.apk',
    size: '7.9 MB',
  },
  {
    platform: 'android',
    availability: 'available',
    version: '0.2.0',
    installer: 'apk',
    url: '/downloads/watch-party-android-0.2.0.apk',
    size: '7.9 MB',
  },
  {
    platform: 'macos',
    availability: 'available',
    version: '0.1.0',
    installer: 'dmg',
    url: '/downloads/watch-party-macos-0.1.0-arm64.dmg',
    size: '33 MB',
  },
];

/** Un enlace solo se pinta si hay disponibilidad real y URL. */
export function isDownloadable(download: Download): boolean {
  return download.availability === 'available' && Boolean(download.url);
}
