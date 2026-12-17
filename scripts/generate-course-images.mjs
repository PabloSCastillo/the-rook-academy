// Genera las imágenes promocionales de cada curso como PNG maestros (portada 16:9 y cuadrada 1:1).
// Requiere playwright-core y Chromium (no son dependencias del proyecto: instalarlos aparte).
// Uso: node scripts/generate-course-images.mjs "$PWD" <carpeta-salida>
// Después: convertir las portadas a WebP de 640 y 1200 px en public/cursos/ y las cuadradas a JPG en marketing/cursos/.
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';

const [, , projectDir, outDir] = process.argv;
mkdirSync(outDir, { recursive: true });

const FONT = `file://${projectDir}/node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2`;
const LOGO = `file://${projectDir}/public/logo-torre.png`;

const C = {
  teal900: '#013a44', teal700: '#014b58', teal600: '#025f6f', teal500: '#017586', teal400: '#0db9b7',
  teal300: '#4ddbc2', teal100: '#c9f5ee', teal50: '#ecfbf8',
  orange700: '#9a3412', orange600: '#c2410c', orange500: '#fe6018', orange400: '#fe8a19', orange100: '#ffe0cc', orange50: '#fff3eb',
  amber400: '#feb526', amber100: '#fff0c7', red700: '#b0182f', red500: '#d01c37', plum800: '#7b123d',
  ink: '#1b1c1c', white: '#ffffff', cream: '#fcf9f8',
};

/* ---------- Ilustraciones (viewBox 600x600) ---------- */
const person = (x, y, s, head, body) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-58" r="34" fill="${head}"/>
    <path d="M-62 40 C-62 -6 -32 -18 0 -18 C32 -18 62 -6 62 40 Z" fill="${body}"/>
  </g>`;

const art = {
  premium: () => `
    <circle cx="300" cy="300" r="250" fill="none" stroke="${C.amber400}" stroke-opacity=".25" stroke-width="2"/>
    <circle cx="300" cy="300" r="200" fill="${C.teal700}"/>
    <circle cx="300" cy="300" r="200" fill="none" stroke="${C.amber400}" stroke-width="6" stroke-dasharray="40 18" />
    ${person(300, 330, 1.9, C.teal100, C.teal400)}
    <g transform="translate(445 140)">
      <circle r="62" fill="${C.amber400}"/>
      <text x="0" y="16" text-anchor="middle" font-size="46" font-weight="800" fill="${C.ink}">1:1</text>
    </g>
    <path d="M120 140 l10 26 26 10 -26 10 -10 26 -10 -26 -26 -10 26 -10z" fill="${C.amber400}"/>
    <path d="M500 450 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" fill="${C.teal300}"/>`,

  'in-company': () => `
    <rect x="90" y="250" width="130" height="270" fill="${C.teal100}"/>
    <rect x="235" y="150" width="150" height="370" fill="${C.white}"/>
    <rect x="400" y="300" width="120" height="220" fill="${C.teal300}"/>
    ${[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2].map((c) => `<rect x="${258 + c * 40}" y="${180 + r * 52}" width="24" height="30" fill="${r % 2 ? C.teal600 : C.amber400}"/>`).join('')).join('')}
    ${[0, 1, 2, 3].map((r) => `<rect x="115" y="${285 + r * 52}" width="80" height="24" fill="${C.teal600}"/>`).join('')}
    <rect x="60" y="520" width="480" height="10" fill="${C.white}" opacity=".6"/>
    <g transform="translate(330 70)">
      <path d="M0 0 h230 a20 20 0 0 1 20 20 v70 a20 20 0 0 1 -20 20 h-150 l-40 36 v-36 h-40 a20 20 0 0 1 -20 -20 v-70 a20 20 0 0 1 20 -20z" fill="${C.orange500}"/>
      <text x="115" y="70" text-anchor="middle" font-size="40" font-weight="800" fill="${C.ink}">Hi team!</text>
    </g>`,

  groups: () => `
    <rect x="70" y="430" width="150" height="90" fill="${C.teal100}"/>
    <rect x="220" y="340" width="150" height="180" fill="${C.teal300}"/>
    <rect x="370" y="250" width="150" height="270" fill="${C.teal600}"/>
    <text x="145" y="490" text-anchor="middle" font-size="34" font-weight="800" fill="${C.teal600}">A2</text>
    <text x="295" y="445" text-anchor="middle" font-size="34" font-weight="800" fill="${C.teal900}">B1</text>
    <text x="445" y="400" text-anchor="middle" font-size="34" font-weight="800" fill="${C.white}">B2</text>
    ${person(145, 395, .62, C.orange500, C.orange600)}
    ${person(295, 305, .62, C.amber400, C.orange500)}
    ${person(445, 215, .62, C.red500, C.red700)}
    <path d="M110 250 C180 140 300 110 420 120" fill="none" stroke="${C.orange600}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 22"/>
    <path d="M405 92 l40 28 -44 22z" fill="${C.orange600}"/>`,

  ielts: () => `
    <rect x="130" y="70" width="330" height="440" rx="8" fill="${C.white}"/>
    <rect x="130" y="70" width="330" height="70" rx="8" fill="${C.teal600}"/>
    <text x="295" y="118" text-anchor="middle" font-size="34" font-weight="800" fill="${C.white}">IELTS</text>
    ${['Listening', 'Reading', 'Writing', 'Speaking'].map((s, i) => `
      <g transform="translate(170 ${200 + i * 78})">
        <rect width="38" height="38" rx="6" fill="${C.teal100}"/>
        <path d="M9 20 l8 8 14 -16" fill="none" stroke="${C.teal600}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="58" y="29" font-size="30" font-weight="700" fill="${C.ink}">${s}</text>
      </g>`).join('')}
    <g transform="translate(455 455)">
      <path d="M-36 30 l-22 90 36 -22 24 34 14 -86z M36 30 l22 90 -36 -22 -24 34 -14 -86z" fill="${C.red700}"/>
      <circle r="72" fill="${C.red500}"/>
      <circle r="54" fill="none" stroke="${C.white}" stroke-width="4" stroke-dasharray="6 8"/>
      <path d="M-24 2 l16 16 32 -34" fill="none" stroke="${C.white}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`,

  'summer-stories': () => `
    <circle cx="420" cy="170" r="110" fill="${C.amber400}"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<line x1="${420 + Math.cos(a) * 135}" y1="${170 + Math.sin(a) * 135}" x2="${420 + Math.cos(a) * 165}" y2="${170 + Math.sin(a) * 165}" stroke="${C.amber400}" stroke-width="10" stroke-linecap="round"/>`; }).join('')}
    <path d="M80 330 C170 300 250 310 300 350 L300 530 C250 490 170 480 80 510 Z" fill="${C.white}"/>
    <path d="M520 330 C430 300 350 310 300 350 L300 530 C350 490 430 480 520 510 Z" fill="${C.cream}"/>
    <path d="M300 350 L300 530" stroke="${C.orange600}" stroke-width="6"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M115 ${372 + i * 32} C170 ${356 + i * 32} 230 ${360 + i * 32} 270 ${382 + i * 32}" fill="none" stroke="${C.teal300}" stroke-width="8" stroke-linecap="round"/>`).join('')}
    ${[0, 1, 2, 3].map((i) => `<path d="M330 ${382 + i * 32} C370 ${360 + i * 32} 430 ${356 + i * 32} 485 ${372 + i * 32}" fill="none" stroke="${C.orange100}" stroke-width="8" stroke-linecap="round"/>`).join('')}
    <text x="60" y="250" font-size="110" font-weight="800" fill="${C.white}">Aa</text>`,

  'speaking-club': () => `
    <g transform="translate(60 90)">
      <path d="M0 0 h330 a24 24 0 0 1 24 24 v130 a24 24 0 0 1 -24 24 h-230 l-60 54 v-54 h-40 a24 24 0 0 1 -24 -24 v-130 a24 24 0 0 1 24 -24z" fill="${C.white}"/>
      <text x="165" y="112" text-anchor="middle" font-size="60" font-weight="800" fill="${C.red700}">Hello!</text>
    </g>
    <g transform="translate(200 300)">
      <path d="M24 0 h330 a24 24 0 0 1 24 24 v130 a24 24 0 0 1 -24 24 h-40 v54 l-60 -54 h-230 a24 24 0 0 1 -24 -24 v-130 a24 24 0 0 1 24 -24z" fill="${C.amber400}"/>
      <text x="189" y="112" text-anchor="middle" font-size="54" font-weight="800" fill="${C.ink}">Let's talk!</text>
    </g>
    <circle cx="500" cy="80" r="16" fill="${C.amber400}"/>
    <circle cx="545" cy="125" r="9" fill="${C.white}" opacity=".7"/>
    <circle cx="90" cy="520" r="12" fill="${C.white}" opacity=".7"/>`,
};

/* ---------- Datos y tema visual de cada curso ---------- */
const courses = [
  { id: 'premium', family: 'A tu medida', name: 'Premium', tagline: 'Inglés 100% enfocado en vos', fact: 'Elegí días y horarios',
    bg: `radial-gradient(circle at 80% 30%, ${C.teal700}, ${C.teal900} 70%)`, text: C.white, accent: C.amber400, pillBg: C.amber400, pillText: C.ink, brand: C.white },
  { id: 'in-company', family: 'A tu medida', name: 'In Company', tagline: 'Inglés diseñado para los desafíos de tu equipo', fact: 'Elegí días y horarios',
    bg: `linear-gradient(135deg, ${C.teal500}, ${C.teal600} 60%, ${C.teal700})`, text: C.white, accent: C.amber400, pillBg: C.orange500, pillText: C.ink, brand: C.white },
  { id: 'groups', family: 'Programas', name: 'Small Groups', tagline: 'Avanzá de nivel cada 3 meses', fact: 'Comienzan en marzo · 3 a 6 alumnos',
    bg: `linear-gradient(135deg, ${C.orange50}, ${C.orange100})`, text: C.ink, accent: C.orange600, pillBg: C.teal600, pillText: C.white, brand: C.teal600 },
  { id: 'ielts', family: 'Programas', name: 'IELTS', tagline: 'Llegá seguro al examen y lográ tu objetivo', fact: 'Comienzan en marzo · 5 meses',
    bg: `linear-gradient(135deg, ${C.teal50}, ${C.teal100})`, text: C.teal900, accent: C.red700, pillBg: C.red700, pillText: C.white, brand: C.teal600 },
  { id: 'summer-stories', family: 'Workshops / Labs', name: 'Summer Stories', tagline: 'Este verano leemos en inglés', fact: 'Comienza la primera semana de cada mes',
    bg: `linear-gradient(135deg, ${C.orange400}, ${C.orange500} 55%, ${C.orange600})`, text: C.ink, accent: C.ink, pillBg: C.teal900, pillText: C.white, brand: C.ink },
  { id: 'speaking-club', family: 'Workshops / Labs', name: 'Speaking Workshop / Speaking Lab', tagline: 'Perdele el miedo a hablar', fact: 'Comienza la primera semana de cada mes',
    bg: `linear-gradient(135deg, ${C.red500}, ${C.red700} 55%, ${C.plum800})`, text: C.white, accent: C.amber400, pillBg: C.white, pillText: C.red700, brand: C.white },
];

const base = (w, h, body, c) => `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: Manrope; src: url('${FONT}') format('woff2'); font-weight: 200 800; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${w}px; height: ${h}px; overflow: hidden; }
  body { font-family: Manrope, sans-serif; background: ${c.bg}; color: ${c.text}; position: relative; }
  .brand { display: flex; align-items: center; gap: 14px; font-weight: 800; color: ${c.brand}; }
  .brand img { width: auto; }
  .eyebrow { text-transform: uppercase; letter-spacing: .16em; font-weight: 800; color: ${c.accent}; }
  h1 { font-weight: 800; letter-spacing: -.03em; line-height: .98; }
  .tagline { font-weight: 600; opacity: .92; }
  .pill { display: inline-block; background: ${c.pillBg}; color: ${c.pillText}; font-weight: 800; border-radius: 999px; }
  .bar { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(90deg, ${C.teal400}, ${C.amber400}, ${C.orange500}, ${C.red500}, ${C.plum800}); }
  svg text { font-family: Manrope, sans-serif; }
</style></head><body>${body}</body></html>`;

// Portada horizontal 16:9 (tarjetas del sitio)
const wide = (c) => base(1200, 675, `
  <div style="position:absolute;inset:0;padding:64px 0 0 72px;width:640px;display:flex;flex-direction:column">
    <div class="brand" style="font-size:24px"><img src="${LOGO}" style="height:44px">The Rook English</div>
    <div style="margin-top:auto;margin-bottom:96px">
      <p class="eyebrow" style="font-size:20px">${c.family}</p>
      <h1 style="font-size:${c.name.length > 14 ? 62 : 104}px;margin-top:18px">${c.name}</h1>
      <p class="tagline" style="font-size:34px;margin-top:22px">${c.tagline}</p>
      <p class="pill" style="font-size:22px;padding:12px 26px;margin-top:34px">${c.fact}</p>
    </div>
  </div>
  <svg viewBox="0 0 600 600" style="position:absolute;right:40px;top:55px;width:560px;height:560px">${art[c.id]()}</svg>
  <div class="bar" style="height:12px"></div>`, c);

// Cuadrada 1:1 (Instagram, WhatsApp)
const square = (c) => base(1080, 1080, `
  <div class="brand" style="position:absolute;top:64px;left:72px;font-size:30px"><img src="${LOGO}" style="height:56px">The Rook English</div>
  <svg viewBox="0 0 600 600" style="position:absolute;right:50px;top:120px;width:520px;height:520px">${art[c.id]()}</svg>
  <div style="position:absolute;left:72px;right:72px;bottom:110px">
    <p class="eyebrow" style="font-size:24px">${c.family}</p>
    <h1 style="font-size:${c.name.length > 14 ? 84 : 120}px;margin-top:18px">${c.name}</h1>
    <p class="tagline" style="font-size:40px;margin-top:20px">${c.tagline}</p>
    <p class="pill" style="font-size:28px;padding:14px 32px;margin-top:34px">${c.fact}</p>
  </div>
  <div class="bar" style="height:16px"></div>`, c);

const browser = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome', args: ['--allow-file-access-from-files'] });
for (const [kind, render, w, h] of [['wide', wide, 1200, 675], ['square', square, 1080, 1080]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  for (const c of courses) {
    const file = `${outDir}/${c.id}-${kind}.html`;
    writeFileSync(file, render(c));
    await page.goto('file://' + file);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${outDir}/${c.id}-${kind}.png` });
  }
}
await browser.close();
console.log('ok');
