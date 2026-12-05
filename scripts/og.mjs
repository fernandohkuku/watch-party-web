/**
 * Genera las imágenes sociales y el icono de iOS a partir de SVG.
 * Uso: npm run og
 *
 * PLACEHOLDER de marca: cuando exista el logo definitivo, sustituye los SVG de este script.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="amber" cx="72%" cy="8%" r="80%">
      <stop offset="0" stop-color="#FFB35C" stop-opacity="0.26"/>
      <stop offset="0.62" stop-color="#FFB35C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="violet" cx="8%" cy="96%" r="70%">
      <stop offset="0" stop-color="#7C6CFF" stop-opacity="0.2"/>
      <stop offset="0.7" stop-color="#7C6CFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="poster-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3D2D63"/><stop offset="1" stop-color="#191224"/>
    </linearGradient>
    <linearGradient id="poster-b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6A432A"/><stop offset="1" stop-color="#241610"/>
    </linearGradient>
    <linearGradient id="poster-c" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2B5563"/><stop offset="1" stop-color="#101F25"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#0A0A0F"/>
  <rect width="1200" height="630" fill="url(#amber)"/>
  <rect width="1200" height="630" fill="url(#violet)"/>

  <g transform="translate(88 84)">
    <rect width="60" height="60" rx="15" fill="#14141C" stroke="#FFFFFF" stroke-opacity="0.14"/>
    <circle cx="30" cy="30" r="19" fill="none" stroke="#FFB35C" stroke-opacity="0.35" stroke-width="1.4"/>
    <path d="M25.5 21v18L41 30z" fill="#FFB35C"/>
  </g>

  <text x="88" y="318" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="92" font-weight="700" letter-spacing="-3" fill="#F5F2EC">Watch Party</text>
  <text x="88" y="384" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="32" fill="#A8A3B2">Mira juntos, al mismo tiempo.</text>
  <text x="88" y="520" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="23" font-weight="500" fill="#FFB35C">Android TV · Android · Fire TV · macOS</text>
  <rect x="88" y="470" width="150" height="2" fill="#FFB35C" fill-opacity="0.65"/>

  <g transform="translate(742 148)">
    <rect width="372" height="228" rx="18" fill="#14141C" stroke="#FFFFFF" stroke-opacity="0.12"/>
    <rect x="20" y="20" width="332" height="188" rx="10" fill="#07070B"/>
    <rect x="38" y="38" width="70" height="52" rx="6" fill="url(#poster-a)"/>
    <rect x="118" y="38" width="70" height="52" rx="6" fill="url(#poster-b)"/>
    <rect x="198" y="38" width="70" height="52" rx="6" fill="url(#poster-c)"/>
    <rect x="278" y="38" width="54" height="52" rx="6" fill="url(#poster-a)"/>
    <rect x="38" y="100" width="70" height="52" rx="6" fill="url(#poster-c)"/>
    <rect x="118" y="100" width="70" height="52" rx="6" fill="url(#poster-a)"/>
    <rect x="198" y="100" width="70" height="52" rx="6" fill="url(#poster-b)"/>
    <rect x="278" y="100" width="54" height="52" rx="6" fill="url(#poster-c)"/>
    <circle cx="166" cy="114" r="27" fill="#FFB35C" fill-opacity="0.96"/>
    <path d="M159 102v24l20-12z" fill="#1A1206"/>
  </g>
</svg>`;

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#0A0A0F"/>
  <circle cx="32" cy="32" r="21" fill="none" stroke="#FFB35C" stroke-opacity="0.28" stroke-width="1.5"/>
  <path d="M26.5 21.5v21L45 32z" fill="#FFB35C"/>
</svg>`;

await mkdir('public', { recursive: true });

await sharp(Buffer.from(ogSvg)).png().toFile('public/og.png');
await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile('public/apple-touch-icon.png');

console.log('Generados public/og.png y public/apple-touch-icon.png');
