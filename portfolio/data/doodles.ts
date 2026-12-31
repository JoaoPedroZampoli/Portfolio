import type { DoodleProps } from "@/types";

/** Desenhos em volta do texto da página Sobre. O `x` parte do meio da página. */
export const boardDoodles: DoodleProps[] = [
  { name: "casa", x: -888, y: 52, size: 196, duration: 2.8 },
  { name: "globo", x: -723, y: 219, size: 162, duration: 2.6 },
  { name: "ponte", x: -888, y: 367, size: 176, duration: 2.6 },
  { name: "nota", x: -718, y: 432, size: 176, duration: 1.4 },
  { name: "fita", x: -569, y: 541, size: 158, duration: 1.5 },
  { name: "dado", x: -370, y: 490, size: 140, duration: 4.5, rests: true },
  { name: "planeta", x: -698, y: 717, size: 166, duration: 3 },
  { name: "pc", x: -469, y: 766, size: 158, duration: 3.2, rests: true },
  { name: "lampada", x: 588, y: 88, size: 144, duration: 3.6, rests: true },
  { name: "livro", x: 592, y: 380, size: 140, duration: 4.2, rests: true },
  { name: "fliper", x: 581, y: 666, size: 158, duration: 2.4 },
];
