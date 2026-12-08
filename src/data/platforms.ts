/**
 * Única fuente de verdad de plataformas: versiones, requisitos, descargas e instrucciones.
 * El botón de descarga solo aparece si existe `file.url`.
 */
export interface Art {
  /** Encabezado de la ilustración (pantalla o menú del dispositivo). */
  title: string;
  rows: string[];
  /** Fila que hay que elegir. */
  active: number;
}
export interface Step {
  title: string;
  text: string;
  art?: Art;
  /** Captura real; sustituye a la ilustración. */
  shot?: { src: string; width: number; height: number; alt: string };
  warn?: string;
}
export interface Trouble {
  q: string;
  a: string;
}
export interface FileInfo {
  url?: string;
  version: string;
  format: 'APK' | 'DMG';
  size: string;
  built: string;
}
export interface Platform {
  id: string;
  name: string;
  icon: 'tv' | 'phone' | 'stick' | 'mac';
  status: 'available' | 'experimental';
  summary: string;
  requirements: string[];
  file: FileInfo;
  before: { title: string; text: string }[];
  steps: Step[];
  troubles: Trouble[];
}

const apk: FileInfo = {
  url: '/downloads/watch-party-android-0.2.0.apk',
  version: '0.2.0',
  format: 'APK',
  size: '7.9 MB',
  built: '4 dic 2026',
};

const oldBuild = {
  title: 'Sin reacciones todavía.',
  text: 'Este instalador es anterior a las reacciones y el chat. La entrada desde el navegador sí los tiene.',
};
const appName = {
  title: 'Aparece como «Watch Party».',
  text: 'Es el nombre que todavía lleva la app de Houselights.',
};

const join: Step = {
  title: 'Abre la app y escribe el código',
  text: 'Son 6 caracteres que te pasa el anfitrión. Después pulsa «Unirse».',
  art: { title: 'Watch Party', rows: ['Código de la sala', '_ _ _ _ _ _', 'Unirse a la sala'], active: 2 },
};

const commonTroubles: Trouble[] = [
  { q: '«Código incorrecto o sala no encontrada»', a: 'Revisa los 6 caracteres. Si la sala se cerró, el anfitrión tiene que crear otra y darte el código nuevo.' },
  { q: '«El anfitrión todavía no está reproduciendo»', a: 'La sala existe, pero falta que el anfitrión dé play en Stremio.' },
  { q: '«Este dispositivo no puede reproducir esta fuente»', a: 'El anfitrión puede crear la sala con otra fuente, por ejemplo una en MP4 / H.264.' },
];

export const platforms: Platform[] = [
  {
    id: 'android-tv',
    name: 'Android TV',
    icon: 'tv',
    status: 'available',
    summary: 'Para ver en la tele o en un TV box, manejado con el mando.',
    requirements: ['Android 7 o superior', 'Internet'],
    file: apk,
    before: [
      appName,
      { title: 'Tu tele pedirá permiso.', text: 'No está en Google Play: hay que permitir la instalación desde la app que abra el archivo.' },
      oldBuild,
    ],
    steps: [
      { title: 'Lleva el archivo a la tele', text: 'La forma más cómoda es la app «Downloader» de Google Play: escribe en ella la dirección corta de esta web terminada en /apk. También sirve una memoria USB.', art: { title: 'Downloader', rows: ['Escribe una dirección', '…/apk', 'Go'], active: 2 } },
      { title: 'Permite instalar', text: 'Cuando la tele avise, entra en Ajustes y activa el permiso para la app que estás usando.', art: { title: 'Instalar apps desconocidas', rows: ['Chrome', 'Downloader', 'Archivos'], active: 1 }, warn: 'Puedes volver a desactivar el permiso al terminar.' },
      { title: 'Instala', text: 'Abre el APK y elige «Instalar».', art: { title: '¿Instalar esta aplicación?', rows: ['Cancelar', 'Instalar'], active: 1 } },
      join,
    ],
    troubles: [
      { q: 'No aparece el permiso de instalación', a: 'Búscalo en Ajustes › Apps › Seguridad y restricciones › Fuentes desconocidas. El nombre del menú cambia según la marca.' },
      ...commonTroubles,
    ],
  },
  {
    id: 'android',
    name: 'Móvil y tablet',
    icon: 'phone',
    status: 'available',
    summary: 'La misma app, con controles táctiles. En el móvil la sala se ve en horizontal.',
    requirements: ['Android 7 o superior', 'Internet'],
    file: apk,
    before: [appName, { title: 'Android avisará.', text: 'No está en Google Play, así que pedirá permitir «orígenes desconocidos».' }, oldBuild],
    steps: [
      { title: 'Descarga el APK', text: 'Hazlo desde el navegador del propio teléfono.', art: { title: 'Descargas', rows: ['watch-party-0.2.0.apk', 'Abrir'], active: 1 } },
      { title: 'Permite instalar desde el navegador', text: 'Android te lleva a Ajustes: activa «Permitir de esta fuente» y regresa.', art: { title: 'Instalar apps desconocidas', rows: ['Permitir de esta fuente  ●'], active: 0 } },
      { title: 'Instala', text: 'Pulsa «Instalar». Si Play Protect pregunta, revisa que el archivo venga de esta web antes de continuar.', art: { title: '¿Instalar esta app?', rows: ['Cancelar', 'Instalar'], active: 1 } },
      join,
    ],
    troubles: [
      { q: '«No se instaló la app»', a: 'Si tenías una versión instalada desde otro sitio, desinstálala y vuelve a intentarlo.' },
      ...commonTroubles,
    ],
  },
  {
    id: 'fire-tv',
    name: 'Fire TV',
    icon: 'stick',
    status: 'experimental',
    summary: 'Usa el mismo APK que Android TV. Todavía no lo hemos probado en un Fire TV.',
    requirements: ['Fire OS 6 o superior', 'No compatible con modelos Vega OS'],
    file: apk,
    before: [
      { title: 'Es experimental.', text: 'Debería funcionar, pero no está comprobado en ningún modelo.' },
      { title: 'Solo Fire OS.', text: 'Los Fire TV con Vega OS no admiten archivos APK.' },
      appName,
    ],
    steps: [
      { title: 'Instala «Downloader»', text: 'Búscala en la tienda de apps de Amazon.', art: { title: 'Buscar', rows: ['downloader', 'Downloader · Obtener'], active: 1 } },
      { title: 'Permite apps de origen desconocido', text: 'Ve a Mi Fire TV › Opciones para desarrolladores y actívalo para Downloader.', art: { title: 'Opciones para desarrolladores', rows: ['Depuración', 'Instalar apps desconocidas', 'Downloader: activado'], active: 2 }, warn: '¿No ves el menú? En Mi Fire TV › Acerca de, pulsa OK siete veces sobre el nombre del dispositivo.' },
      { title: 'Descarga e instala', text: 'Escribe en Downloader la dirección corta de esta web terminada en /apk y elige «Instalar».', art: { title: 'Downloader', rows: ['…/apk', 'Go'], active: 1 } },
      join,
    ],
    troubles: [{ q: '«No se instaló la app»', a: 'Comprueba que tu modelo use Fire OS 6 o superior. Los modelos con Vega OS no son compatibles.' }, ...commonTroubles],
  },
  {
    id: 'macos',
    name: 'Mac',
    icon: 'mac',
    status: 'available',
    summary: 'App de escritorio con el reproductor integrado en la ventana.',
    requirements: ['Mac con chip Apple (M1 o posterior)', 'Internet'],
    file: { url: '/downloads/watch-party-macos-0.1.0-arm64.dmg', version: '0.1.0', format: 'DMG', size: '33 MB', built: '4 dic 2026' },
    before: [
      { title: 'macOS la bloqueará la primera vez.', text: 'La app no está firmada por Apple. Se autoriza una sola vez desde Ajustes.' },
      { title: 'No funciona en Mac con Intel.', text: 'Solo chips Apple. Con Intel, entra desde el navegador.' },
      oldBuild,
    ],
    steps: [
      { title: 'Copia la app', text: 'Abre el DMG y arrastra «Watch Party» a Aplicaciones.', art: { title: 'Watch Party', rows: ['Watch Party.app', '→ Aplicaciones'], active: 1 } },
      { title: 'Ábrela una vez', text: 'macOS dirá que no puede verificarla. Pulsa «Listo» (no la muevas a la papelera).', art: { title: 'No se abrió «Watch Party»', rows: ['Trasladar a la Papelera', 'Listo'], active: 1 } },
      { title: 'Autorízala', text: 'En Ajustes del Sistema › Privacidad y seguridad, baja hasta el aviso y pulsa «Abrir de todos modos».', art: { title: 'Privacidad y seguridad', rows: ['Se bloqueó «Watch Party»', 'Abrir de todos modos'], active: 1 }, warn: 'En macOS 14 o anterior basta con clic derecho sobre la app › Abrir.' },
      join,
    ],
    troubles: [{ q: 'No aparece «Abrir de todos modos»', a: 'Intenta abrir la app otra vez y vuelve a Ajustes enseguida: el botón solo aparece durante un rato.' }, ...commonTroubles],
  },
];

/** Preparación del anfitrión: se hace una sola vez. */
export const setupSteps: Step[] = [
  { title: 'Crea tu usuario', text: 'Solo pide una contraseña (mínimo 8 caracteres). No hay correo ni recuperación: guárdala bien.', art: { title: 'Crea tu cuenta', rows: ['Contraseña', 'Confirmar contraseña', 'Crear usuario'], active: 2 } },
  { title: 'Vincula Stremio', text: 'Apruebas un código con tu sesión de Stremio. Se lee la lista de tus addons; la sesión se cierra al momento y no se guarda.', art: { title: 'Stremio', rows: ['Vincular con Stremio', 'Abrir Stremio para aprobar'], active: 1 } },
  { title: 'Instala el addon', text: 'En tu panel pulsa «Instalar en Stremio», o «Copiar enlace» y pégalo en Stremio › Addons. En «Configurar» eliges tus servicios y el orden de idiomas.', art: { title: 'Tu addon', rows: ['Instalar en Stremio', 'Configurar', 'Copiar enlace'], active: 0 }, warn: 'Ese enlace es solo tuyo: no lo compartas. Si cambias la configuración, vuelve a instalarlo.' },
];

/** Lo que se hace en Stremio cada vez. Capturas reales de Stremio para Mac con «Sintel» (Blender Foundation, CC BY 3.0). */
export const roomSteps: Step[] = [
  { title: 'Elige qué ver', text: 'Abre una película o un episodio en Stremio, como siempre.', shot: { src: '/media/stremio-pelicula.webp', width: 960, height: 600, alt: 'Ficha de la película Sintel en Stremio' } },
  { title: 'Elige una fuente 🎉', text: 'Las fuentes marcadas con 🎉 son las de Houselights: usan tus propios addons.', shot: { src: '/media/stremio-fuentes.webp', width: 348, height: 218, alt: 'Lista de fuentes con las entradas «House · TorBox» marcadas con 🎉' } },
  { title: 'Dale play', text: 'La sala nace justo al empezar la reproducción, no antes.', shot: { src: '/media/stremio-play.webp', width: 920, height: 575, alt: 'Sintel reproduciéndose en Stremio' } },
  { title: 'Comparte el código', text: 'Vuelve a la lista de fuentes: arriba está la tarjeta «SALA». También aparece en tu panel.', shot: { src: '/media/stremio-sala.webp', width: 348, height: 96, alt: 'Tarjeta «House · SALA» con el código de invitación difuminado' } },
];

export const hostSteps: Step[] = [
  ...setupSteps,
  ...roomSteps,
];

export const desktopNote = 'Capturas de Stremio para Mac, con «Sintel» (© Blender Foundation, CC BY 3.0). En Android TV hay un paso más: primero eliges «🎉 Crear sala» y se abre una ficha con las fuentes.';

export const hostTroubles: Trouble[] = [
  { q: 'No aparecen fuentes para la sala', a: 'Tus addons necesitan fuentes compatibles: TorBox (activo por defecto), AllDebrid (se activa al configurar) o enlaces directos. Revisa la configuración del addon.' },
  { q: 'Los invitados no siguen mis saltos', a: 'En Android TV, salta con la barra de progreso. Los botones de retroceder y avanzar de Stremio no avisan del cambio.' },
  { q: 'Los invitados no ven mis subtítulos', a: 'Elige la pista que aparece listada por el addon de Houselights.' },
];
