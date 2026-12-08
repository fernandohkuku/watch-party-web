export const faq: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: 'Salas',
    items: [
      { q: '¿Necesito una cuenta para entrar a una sala?', a: 'No. Como invitado solo escribes el código de 6 caracteres. La cuenta es para quien crea las salas.' },
      { q: '¿Puedo crear una sala desde la app?', a: 'No. La sala se crea desde Stremio, al reproducir con el addon de Houselights.' },
      { q: '¿Los invitados pueden pausar a todos?', a: 'No. Los controles del invitado (volumen, audio, subtítulos, pantalla completa) solo afectan a su dispositivo.' },
      { q: '¿Cuánto dura una sala?', a: 'Mientras el anfitrión no la cierre. Si el servidor se reinicia, hay que crear otra.' },
    ],
  },
  {
    group: 'Reproducción',
    items: [
      { q: '¿El vídeo pasa por Houselights?', a: 'No. Cada dispositivo lo reproduce directamente desde la fuente; Houselights solo coordina el momento.' },
      { q: '¿La sincronía es exacta?', a: 'Se corrige sola mientras ves. Al arrancar o saltar puede haber unas fracciones de segundo de diferencia, sobre todo si el anfitrión usa una tele.' },
      { q: '¿Y el idioma y los subtítulos?', a: 'Cada invitado elige su audio y puede ocultar los subtítulos. Los subtítulos que el anfitrión elige desde la lista del addon llegan a todos.' },
      { q: '¿Puedo ver sin instalar nada?', a: 'Sí, desde el navegador. No todos los formatos se reproducen ahí (por ejemplo MKV, HEVC o E-AC3).' },
    ],
  },
  {
    group: 'Instalación y complemento',
    items: [
      { q: '¿Por qué mi dispositivo muestra una advertencia?', a: 'Las apps se descargan desde esta web, no desde una tienda, y la de Mac no está firmada por Apple. Descárgalas solo de aquí.' },
      { q: '¿Funciona en iPhone, iPad o Apple TV?', a: 'No hay app. En iPhone y iPad puedes probar la entrada desde el navegador, con las limitaciones de formato.' },
      { q: '¿HL Reacciones es obligatorio?', a: 'No. Todo funciona sin él. Solo añade las reacciones encima de Stremio en la pantalla del anfitrión.' },
    ],
  },
];
