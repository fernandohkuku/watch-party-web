/**
 * Textos del sitio (español de México).
 *
 * La URL del addon vive en `src/data/site.ts` (`addonUrl`). Mientras esté vacía,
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
  | 'copy'
  | 'link';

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
    urlLabel: string;
    copy: string;
    copied: string;
    unavailable: string;
    note: string;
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
      'Watch Party es un addon de Stremio para ver contenido en grupo y sincronizado. Disponible para Android TV, Android, Fire TV y macOS.',
  },
  nav: {
    about: 'Qué hace',
    install: 'Instalar',
    downloads: 'Descargas',
  },
  hero: {
    eyebrow: 'Android TV · Android · Fire TV · macOS',
    titleLines: ['Mira juntos,', 'al mismo tiempo.'],
    subtitle:
      'Watch Party sincroniza la reproducción para que todos vean lo mismo, estén donde estén. Crea una sala, comparte el código y listo.',
    primaryCta: 'Descargar',
    secondaryCta: 'Instalar el addon',
  },
  about: {
    title: 'Qué hace',
    intro: 'Lo básico, sin vueltas.',
    items: [
      {
        icon: 'play',
        title: 'Crea una sala',
        text: 'Elige qué van a ver y comparte un código corto con tus invitados.',
      },
      {
        icon: 'bolt',
        title: 'Todos al mismo tiempo',
        text: 'La reproducción se mantiene sincronizada: si alguien se pausa o se adelanta, la app lo acomoda.',
      },
      {
        icon: 'devices',
        title: 'Cada quien en su pantalla',
        text: 'Android TV, Android, Fire TV y macOS, dentro de la misma sala.',
      },
    ],
  },
  addon: {
    title: 'Instala el addon',
    intro: 'Watch Party vive dentro de Stremio. Solo agrega el addon una vez.',
    steps: [
      'Abre Stremio en tu TV, celular o Mac.',
      'Entra a Addons y elige «Instalar desde URL».',
      'Pega la dirección del addon y confirma.',
      'Abre el addon y elige crear una sala.',
    ],
    urlLabel: 'Dirección del addon',
    copy: 'Copiar URL',
    copied: 'Copiada',
    unavailable: 'Próximamente',
    note: 'El código de la sala aparece cuando empieza la reproducción. Compártelo con quien vaya a ver contigo.',
  },
  downloads: {
    title: 'Descargas',
    intro: 'Elige tu plataforma. Los instaladores aparecen aquí en cuanto estén disponibles.',
    available: 'Disponible',
    comingSoon: 'Próximamente',
    download: 'Descargar',
    note: 'Los enlaces se activan al publicar cada versión.',
    items: {
      'android-tv': {
        name: 'Android TV',
        tagline: 'Para la televisión de la sala.',
      },
      android: {
        name: 'Android',
        tagline: 'Para tu celular o tablet.',
      },
      'fire-tv': {
        name: 'Fire TV',
        tagline: 'Para tu Fire TV Stick.',
      },
      macos: {
        name: 'macOS',
        tagline: 'Para tu Mac.',
      },
    },
  },
  footer: {
    tagline: 'Mira juntos, al mismo tiempo.',
    contact: 'Contacto',
    rights: 'Todos los derechos reservados.',
  },
};
