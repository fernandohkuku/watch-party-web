/**
 * Textos del sitio (español de México).
 *
 * La URL de alta vive en `src/data/site.ts` (`signupUrl`). Mientras esté vacía,
 * la página muestra «Próximamente» y no inventa una dirección.
 */

import type { PlatformId } from '../data/downloads';

export type IconName =
  | 'play'
  | 'devices'
  | 'bolt'
  | 'download'
  | 'check'
  | 'arrow'
  | 'tv'
  | 'phone'
  | 'stick'
  | 'mac'
  | 'link'
  | 'copy';

export interface AboutItem {
  icon: IconName;
  title: string;
  text: string;
}

export interface DownloadCopy {
  name: string;
  tagline: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    install: string;
    downloads: string;
  };
  hero: {
    eyebrow: string;
    titleLines: [string, string];
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    intro: string;
    items: AboutItem[];
  };
  addon: {
    title: string;
    intro: string;
    steps: string[];
    room: { title: string; text: string };
    rooms: { title: string; text: string };
    account: {
      label: string;
      text: string;
      open: string;
      copy: string;
      copied: string;
      note: string;
    };
    note: string;
    unavailable: string;
  };
  downloads: {
    title: string;
    intro: string;
    available: string;
    comingSoon: string;
    download: string;
    note: string;
    items: Record<PlatformId, DownloadCopy>;
  };
  footer: {
    tagline: string;
    contact: string;
    rights: string;
  };
}

export const content: SiteContent = {
  meta: {
    title: 'Watch Party — Mira juntos, al mismo tiempo',
    description:
      'Watch Party es un addon de Stremio para ver en grupo y sincronizado. Se configura desde la web; el anfitrión crea la sala desde Stremio y los invitados entran con un código.',
  },
  nav: {
    about: 'Qué hace',
    install: 'Instalar addon',
    downloads: 'Descargas',
  },
  hero: {
    eyebrow: 'Android TV · Fire TV · Móvil · Mac OS',
    titleLines: ['Mira juntos,', 'al mismo tiempo.'],
    subtitle:
      'Watch Party sincroniza la reproducción para que todos vean lo mismo. La sala se crea desde Stremio; tus invitados solo escriben el código en la app.',
    primaryCta: 'Descargar',
    secondaryCta: 'Instalar addon',
  },
  about: {
    title: 'Qué hace',
    intro: 'Lo básico, sin vueltas.',
    items: [
      {
        icon: 'play',
        title: 'La sala se crea desde Stremio',
        text: 'Abre una película o serie en Stremio, elige la fuente de Watch Party y dale play. Ahí mismo aparece el código de la sala.',
      },
      {
        icon: 'bolt',
        title: 'Todos al mismo tiempo',
        text: 'La reproducción se mantiene sincronizada: si el anfitrión pausa o se adelanta, la app acomoda a los invitados.',
      },
      {
        icon: 'devices',
        title: 'Cada quien en su pantalla',
        text: 'El anfitrión usa Stremio. Los invitados entran con el código desde Android TV, Fire TV, Móvil o Mac OS.',
      },
    ],
  },
  addon: {
    title: 'Instalar addon',
    intro:
      'Watch Party vive dentro de Stremio, pero primero se configura en la web. Cada persona obtiene su propio enlace de addon.',
    steps: [
      'Entra a la dirección de tu cuenta y crea tu usuario.',
      'Vincula tu cuenta de Stremio una sola vez.',
      'Copia el enlace que aparece en tu panel y pégalo en Stremio: Addons → Instalar desde URL.',
      'Abre una película o serie, elige la fuente de Watch Party y dale play. Ahí se crea la sala.',
    ],
    room: {
      title: 'La sala se crea desde Stremio',
      text: 'No hay botón de «crear sala» en la app. Al empezar la reproducción en Stremio, el servidor crea la sala y muestra el código.',
    },
    rooms: {
      title: 'Tu dirección de salas',
      text: 'Al terminar, tu cuenta te da una dirección para ver tus salas desde el móvil o el navegador. Puedes compartirla con tus amigos.',
    },
    account: {
      label: 'Entra aquí',
      text: 'Crea tu usuario y contraseña. No hay correo ni recuperación: guarda bien tu contraseña.',
      open: 'Abrir',
      copy: 'Copiar',
      copied: 'Copiada',
      note: 'Esta dirección no se pega en Stremio: aquí se configura tu cuenta. El enlace que sí se pega te lo da tu panel al final.',
    },
    note: 'Comparte el código con tus invitados. Ellos lo escriben en la app y ven la misma reproducción en su pantalla.',
    unavailable: 'Próximamente',
  },
  downloads: {
    title: 'Descargas',
    intro: 'Las apps son para entrar con el código. El anfitrión solo necesita Stremio.',
    available: 'Disponible',
    comingSoon: 'Próximamente',
    download: 'Descargar',
    note: 'El mismo APK sirve para Android TV, Fire TV y Móvil (Android 7 o superior). En Mac, la primera vez ábrela con clic derecho → Abrir: la app aún no está firmada por Apple.',
    items: {
      'android-tv': {
        name: 'Android TV',
        tagline: 'Para la televisión o un TV box.',
      },
      android: {
        name: 'Móvil',
        tagline: 'Para tu celular o tablet.',
      },
      'fire-tv': {
        name: 'Fire TV',
        tagline: 'Para tu Fire TV Stick.',
      },
      macos: {
        name: 'Mac OS',
        tagline: 'Para tu Mac con Apple Silicon.',
      },
    },
  },
  footer: {
    tagline: 'Mira juntos, al mismo tiempo.',
    contact: 'Contacto',
    rights: 'Todos los derechos reservados.',
  },
};
