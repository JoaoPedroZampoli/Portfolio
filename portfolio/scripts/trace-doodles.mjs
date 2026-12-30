/**
 * Extrai os traços dos desenhos e dos títulos da página Sobre, para a lousa
 * riscá-los um a um.
 *
 *   node scripts/trace-doodles.mjs
 *
 * Lê o primeiro quadro de cada imagem em `public/desenhos` e a lista `TITLES`,
 * e grava `data/strokes.json`. Rode de novo ao trocar um desenho ou um título;
 * sem traços, a página usa uma entrada mais simples.
 *
 * O caminho: tapa os grãos do giz com um desfoque, afina a mancha até uma linha
 * de 1px (Zhang-Suen), segue essa linha juntando os trechos que continuam retos
 * nos cruzamentos e ordena os traços pelo mais próximo da ponta anterior.
 */
import { readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const require = createRequire(import.meta.url);
// A cópia que o próprio next/font usa.
const { default: fontFromBuffer } = require(
  "next/dist/compiled/@next/font/dist/fontkit",
);

/** `about.title` e `about.timelineTitle` dos dicionários. */
const TITLES = ["Sobre mim", "About me", "Trajetória", "My path"];
/** A fonte de config/fonts.ts, no peso dos títulos. */
const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600";
/** `letter-spacing` dos títulos em styles/globals.css, em em. */
const LETTER_SPACING = -0.022;

/** Os fundos de styles/about.css, no tamanho em que aparecem. */
const BACKDROPS = {
  portrait: { file: "lousa.webp", width: 1920, height: 1060 },
  timeline: { file: "traj-fundo.webp", width: 1920, height: 1240 },
};

const root = resolve(fileURLToPath(import.meta.url), "../..");
/** Lado de um desenho e tamanho da letra, nas unidades dos traços. */
const SIZE = 300;
/** Margem vazia em volta da imagem de trabalho. */
const PAD = 2;
/** Vizinhos em sentido horário, a partir de cima. */
const AROUND = [
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
];

/** Mancha de 0 e 1, já com a margem. */
async function toShape(image, blur, threshold) {
  let pipeline = image.ensureAlpha().extractChannel("alpha");

  if (blur) pipeline = pipeline.blur(blur);
  const { data, info } = await pipeline
    .toColourspace("b-w")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const width = info.width + PAD * 2;
  const height = info.height + PAD * 2;
  const pixels = new Uint8Array(width * height);

  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[y * info.width + x] > threshold)
        pixels[(y + PAD) * width + x + PAD] = 1;

  return { width, height, pixels };
}

function thin({ width, height, pixels }) {
  const line = Uint8Array.from(pixels);
  const offsets = AROUND.map(([dx, dy]) => dy * width + dx);
  const ring = (at) => offsets.map((offset) => line[at + offset]);
  const inside = [];

  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) inside.push(y * width + x);

  for (let changed = true; changed; ) {
    changed = false;
    for (const pass of [0, 1]) {
      const remove = inside.filter((at) => {
        if (!line[at]) return false;
        const p = ring(at);
        const count = p.reduce((sum, value) => sum + value, 0);

        if (count < 2 || count > 6) return false;
        const turns = p.filter((v, i) => !v && p[(i + 1) % 8]).length;
        const [n, , e, , s, , w] = p;

        return (
          turns === 1 &&
          !(pass ? (n && e && w) || (n && s && w) : (n && e && s) || (e && s && w))
        );
      });

      for (const at of remove) line[at] = 0;
      if (remove.length) changed = true;
    }
  }

  // O que sobra tem degraus. Sai todo ponto cujos vizinhos já se tocam sem ele,
  // para que só pontas e cruzamentos tenham um número de vizinhos diferente de 2.
  for (const at of inside) {
    if (!line[at]) continue;
    const around = AROUND.filter((_, i) => line[at + offsets[i]]);

    if (around.length < 2) continue;
    const joined = [around[0]];

    for (const a of joined)
      for (const b of around)
        if (!joined.includes(b) && Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) === 1)
          joined.push(b);
    if (joined.length === around.length) line[at] = 0;
  }

  // O Zhang-Suen apaga por inteiro as manchas minúsculas, como um pingo de giz:
  // cada mancha que ficou sem linha recebe um ponto no meio.
  const seen = new Uint8Array(pixels.length);

  for (const start of inside) {
    if (!pixels[start] || seen[start]) continue;
    const blob = [start];

    seen[start] = 1;
    for (const at of blob)
      for (const offset of offsets)
        if (pixels[at + offset] && !seen[at + offset]) {
          seen[at + offset] = 1;
          blob.push(at + offset);
        }
    if (blob.some((at) => line[at])) continue;
    const mean = (of) =>
      Math.round(blob.reduce((sum, at) => sum + of(at), 0) / blob.length);

    line[mean((at) => Math.floor(at / width)) * width + mean((at) => at % width)] = 1;
  }

  return line;
}

/** Distância de um ponto da mancha até a borda: meia largura do traço ali. */
function halfWidth({ width, height, pixels }, [x, y]) {
  for (let r = 1; r < 60; r++) {
    for (let a = 0; a < 24; a++) {
      const px = Math.round(x + r * Math.cos((a * Math.PI) / 12));
      const py = Math.round(y + r * Math.sin((a * Math.PI) / 12));

      if (px < 0 || py < 0 || px >= width || py >= height || !pixels[py * width + px])
        return r;
    }
  }

  return 60;
}

/** Quebra a linha afinada em trechos entre pontas e cruzamentos. */
function findEdges(line, width) {
  const point = (at) => [at % width, Math.floor(at / width)];
  const neighbours = (at) =>
    AROUND.map(([dx, dy]) => at + dy * width + dx).filter((to) => line[to]);
  const pixels = [...line.keys()].filter((at) => line[at]);
  const isNode = (at) => neighbours(at).length !== 2;
  const used = new Set();
  const key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
  const edges = [];

  const walk = (from, to) => {
    const path = [from, to];

    used.add(key(from, to));
    while (!isNode(path.at(-1))) {
      const next = neighbours(path.at(-1)).find(
        (at) => !used.has(key(path.at(-1), at)),
      );

      if (next === undefined) break;
      used.add(key(path.at(-1), next));
      path.push(next);
    }
    edges.push(path.map(point));
  };

  for (const at of pixels.filter(isNode)) {
    const around = neighbours(at);

    if (!around.length) edges.push([point(at)]);
    for (const to of around) if (!used.has(key(at, to))) walk(at, to);
  }
  // Sobram os laços sem ponta nenhuma, como um círculo solto.
  for (const at of pixels) {
    if (isNode(at)) continue;
    for (const to of neighbours(at)) if (!used.has(key(at, to))) walk(at, to);
  }

  return edges;
}

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (path) =>
  path.reduce((sum, point, i) => (i ? sum + distance(path[i - 1], point) : 0), 0);

/** As duas pontas de um traço e a direção em que ele chega em cada uma. */
function ends(path) {
  const inward = Math.min(9, path.length - 1);
  const angle = (tip, back) => Math.atan2(tip[1] - back[1], tip[0] - back[0]);

  return [
    { at: path[0], angle: angle(path[0], path[inward]) },
    { at: path.at(-1), angle: angle(path.at(-1), path.at(-1 - inward)) },
  ];
}

/** Ângulo entre duas direções, de 0 a PI. */
const between = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

/**
 * Custo de passar de uma ponta à outra sem levantar o giz. Encostadas, aceita
 * até uma quina; com um vão no meio (falha do giz), só se seguir reto.
 */
function joinCost(from, to) {
  const gap = distance(from.at, to.at);
  const turn = between(from.angle, to.angle + Math.PI);

  if (gap <= 4) return turn < 1.9 ? turn : Infinity;
  if (gap > 16) return Infinity;
  const across = Math.atan2(to.at[1] - from.at[1], to.at[0] - from.at[0]);

  return turn < 0.7 && between(from.angle, across) < 0.6
    ? 2 + turn + gap / 10
    : Infinity;
}

/** Junta trechos que se encontram, começando pelos que menos mudam de direção. */
function joinEdges(edges) {
  let paths = edges.map((path) => ({ path, ends: ends(path) }));

  for (;;) {
    let best = { cost: Infinity };

    for (let i = 0; i < paths.length; i++)
      for (let j = i + 1; j < paths.length; j++)
        for (const a of [0, 1])
          for (const b of [0, 1]) {
            const cost = joinCost(paths[i].ends[a], paths[j].ends[b]);

            if (cost < best.cost) best = { cost, i, j, a, b };
          }
    if (best.cost === Infinity) return paths.map(({ path }) => path);
    const first = paths[best.i].path;
    const second = paths[best.j].path;
    const path = [
      ...(best.a === 1 ? first : first.toReversed()),
      ...(best.b === 0 ? second : second.toReversed()),
    ];

    paths = paths.filter((_, index) => index !== best.i && index !== best.j);
    paths.push({ path, ends: ends(path) });
  }
}

/** Ramer-Douglas-Peucker. */
function simplify(path, tolerance) {
  if (path.length < 3) return path;
  const [a, b] = [path[0], path.at(-1)];
  const base = distance(a, b);
  let far = 0;
  let index = 0;

  path.forEach((p, i) => {
    const d = base
      ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / base
      : distance(a, p);

    if (d > far) [far, index] = [d, i];
  });
  if (far <= tolerance) return [a, b];

  return [
    ...simplify(path.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(path.slice(index), tolerance),
  ];
}

/** Um desenho: primeiro o traço mais longo (o contorno), depois sempre o mais próximo. */
function orderDrawing(paths) {
  const left = paths.toSorted((a, b) => lengthOf(b) - lengthOf(a));
  const sorted = left.splice(0, 1);

  while (left.length) {
    const pen = sorted.at(-1).at(-1);
    let best = { cost: Infinity };

    left.forEach((path, index) => {
      for (const flip of [false, true]) {
        const cost = distance(pen, flip ? path.at(-1) : path[0]);

        if (cost < best.cost) best = { cost, index, flip };
      }
    });
    const [path] = left.splice(best.index, 1);

    sorted.push(best.flip ? path.toReversed() : path);
  }

  return sorted;
}

/**
 * Uma letra: da esquerda para a direita, com vantagem para os traços longos (a
 * haste vem antes do pingo e do corte), cada um a partir de cima à esquerda.
 */
function orderLetter(paths) {
  const rank = (path) =>
    Math.min(...path.map(([x]) => x)) - lengthOf(path) * 0.3;
  const corner = ([x, y]) => x + y;

  return paths
    .toSorted((a, b) => rank(a) - rank(b))
    .map((path) =>
      corner(path.at(-1)) < corner(path[0]) ? path.toReversed() : path,
    );
}

/** Traços de uma mancha, deslocados para a posição dela no desenho. */
function trace(shape, { spur, left = 0, top = 0, slack = 1, order = orderDrawing }) {
  const edges = findEdges(thin(shape), shape.width);
  // Farpas que o afinamento deixa ao lado dos traços de verdade.
  const clean = edges.filter(
    (edge) =>
      lengthOf(edge) > spur ||
      !edges.some(
        (other) =>
          lengthOf(other) > spur &&
          other.some((point) => distance(point, edge[0]) < 3 || distance(point, edge.at(-1)) < 3),
      ),
  );

  return order(joinEdges(clean)).map((path) => {
    const reach = Math.max(...path.map((point) => halfWidth(shape, point)));
    const points = simplify(path, 1).map(([x, y]) => [
      Math.round(x - PAD + left),
      Math.round(y - PAD + top),
    ]);

    // Um ponto só vira um risquinho: sem comprimento não há o que animar.
    if (points.length === 1) points.push([points[0][0] + 1, points[0][1]]);

    return {
      d: "M" + points.map((point) => point.join(" ")).join("L"),
      width: Math.round(reach * 2 * slack + 6),
      length: Math.max(6, Math.round(lengthOf(path))),
    };
  });
}

async function traceDoodle(file) {
  const { height } = await sharp(file).metadata();
  const frame = await sharp(file)
    .extract({ left: 0, top: 0, width: height, height })
    .resize(SIZE, SIZE)
    .png()
    .toBuffer();

  return trace(await toShape(sharp(frame), 1.9, 56), { spur: 7 });
}

/** O fundo de uma lousa: a trilha pontilhada vira poucos traços longos. */
async function traceBackdrop({ file, width, height }) {
  const image = await sharp(resolve(root, "public/lousa", file))
    .resize(width, height, { fit: "fill" })
    .png()
    .toBuffer();

  return trace(await toShape(sharp(image), 1.6, 50), { spur: 5 });
}

/** Letra por letra, com a origem no começo da linha de base. */
async function traceTitle(font, text) {
  const run = font.layout(text);
  const scale = SIZE / font.unitsPerEm;
  const strokes = [];
  let pen = 0;

  for (const [index, glyph] of run.glyphs.entries()) {
    const { minX, minY, maxX, maxY } = glyph.path.bbox;

    if (Number.isFinite(minX) && maxX > minX) {
      const left = Math.floor(minX * scale);
      const top = Math.floor(-maxY * scale);
      const width = Math.ceil((maxX - minX) * scale) + 2;
      const height = Math.ceil((maxY - minY) * scale) + 2;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path transform="translate(${-left} ${-top}) scale(${scale} ${-scale})" d="${glyph.path.toSVG()}"/></svg>`;

      strokes.push(
        ...trace(await toShape(sharp(Buffer.from(svg)), 0, 127), {
          spur: 22,
          order: orderLetter,
          // As pontas das letras são retas: a do traço, redonda, precisa sobrar.
          slack: 1.5,
          left: left + pen,
          top,
        }),
      );
    }
    pen += run.positions[index].xAdvance * scale + LETTER_SPACING * SIZE;
  }

  return strokes;
}

async function loadFont() {
  // Sem um navegador no User-Agent, o Google Fonts responde com o TTF.
  const css = await (await fetch(FONT_CSS)).text();
  const url = css.match(/url\((https:[^)]+)\)/)?.[1];

  if (!url) throw new Error("O Google Fonts não devolveu a fonte.");

  return fontFromBuffer(Buffer.from(await (await fetch(url)).arrayBuffer()));
}

const folder = resolve(root, "public/desenhos");
const files = (await readdir(folder)).filter((name) => name.endsWith(".webp"));
const font = await loadFont();
const [doodles, titles, backdrops] = await Promise.all([
  Promise.all(
    files.map(async (name) => [
      basename(name, ".webp"),
      await traceDoodle(resolve(folder, name)),
    ]),
  ),
  Promise.all(TITLES.map(async (text) => [text, await traceTitle(font, text)])),
  Promise.all(
    Object.entries(BACKDROPS).map(async ([name, backdrop]) => [
      name,
      await traceBackdrop(backdrop),
    ]),
  ),
]);

await writeFile(
  resolve(root, "data/strokes.json"),
  JSON.stringify(
    { doodles: Object.fromEntries(doodles), titles: Object.fromEntries(titles), backdrops: Object.fromEntries(backdrops), },
    null,
    1,
  ) + "\n",
);
for (const [name, strokes] of [...doodles, ...titles, ...backdrops])
  // eslint-disable-next-line no-console
  console.log(name, strokes.length, "traços");
