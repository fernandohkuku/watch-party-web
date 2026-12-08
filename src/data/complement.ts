import type { FileInfo, Step, Trouble } from './platforms';

/** HL Reacciones. Sin `file.url` no se muestra botón de descarga. */
export const complement = {
  name: 'HL Reacciones',
  /** Nombre que todavía muestra el instalador en el dispositivo. */
  installedName: 'WP Reacciones',
  file: undefined as FileInfo | undefined,
  requirements: ['Android TV o Android 8 o superior', 'Permiso «Mostrar sobre otras apps»', 'Tu cuenta de anfitrión'],
  phrases: ['Jajaja', '¡Qué buena!', '¡No puede ser!', '¿Pausamos?', 'Ya vuelvo', '¡Gracias!'],
  emojis: ['😂', '😍', '😮', '😱', '👏', '🔥'],
  steps: [
    { title: 'Instala el APK en la tele', text: 'Igual que la app de Android TV. Aparece como «WP Reacciones».' },
    { title: 'Da el permiso', text: 'Pulsa «Dar permiso» y activa «Mostrar sobre otras apps».', art: { title: 'Reacciones en pantalla', rows: ['Falta un permiso', 'Dar permiso'], active: 1 }, warn: 'Muchas teles no ofrecen esta pantalla. En ese caso no se puede usar: reacciona desde tu panel.' },
    { title: 'Abre Stremio y crea la sala', text: 'No pide código: reconoce las salas que creas desde esa tele.', art: { title: 'HL Reacciones', rows: ['Listo · esperando una sala'], active: 0 } },
    { title: 'Opcional: usa el mando', text: 'Elige dos teclas que Stremio no use y actívalas en Accesibilidad. Una abre emojis y la otra frases.', art: { title: 'Teclas del mando', rows: ['Emojis · tecla 1', 'Frases · tecla 2', 'Activar en Accesibilidad'], active: 2 } },
  ] as Step[],
  troubles: [
    { q: 'Dejó de aparecer después de reiniciar la tele', a: 'Abre la app del complemento una vez. Algunas marcas cierran los servicios en segundo plano; permite la app en su gestor de seguridad.' },
  ] as Trouble[],
};
