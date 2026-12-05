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
 *     url: '/media/watch-party-android-tv-1.0.0.apk',
 *     size: '48 MB',
 *   }
 *
 * Los archivos pueden servirse desde `public/media/` o desde una URL externa.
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
  { platform: 'android-tv', availability: 'coming-soon', installer: 'apk' },
  { platform: 'android', availability: 'coming-soon', installer: 'apk' },
  { platform: 'fire-tv', availability: 'coming-soon', installer: 'apk' },
  { platform: 'macos', availability: 'coming-soon', installer: 'dmg' },
];

/** Un enlace solo se pinta si hay disponibilidad real y URL. */
export function isDownloadable(download: Download): boolean {
  return download.availability === 'available' && Boolean(download.url);
}
