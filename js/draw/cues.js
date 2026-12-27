// 지금 할 일을 알려주는 작은 그림 — 글자를 못 읽어도 알 수 있게 (숟가락, 꼭꼭, 반찬, 쉬기, 별)

import { flower, star } from './parts.js';

const wrap = (inner) => `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
const bowl = '<path d="M20 58 H80 C80 78 68 86 50 86 C32 86 20 78 20 58Z" fill="#8fb8e6"/><path d="M26 58 C28 42 40 38 50 38 C60 38 72 42 74 58Z" fill="#fffdf8" stroke="#e2cba6" stroke-width="2"/><path d="M20 58 H80" stroke="#6593cf" stroke-width="4" stroke-linecap="round"/>';
const spoon = '<g transform="rotate(38 66 34)"><rect x="63" y="28" width="6" height="40" rx="3" fill="#f2a65a"/><ellipse cx="66" cy="20" rx="11" ry="14" fill="#f8c65c"/><ellipse cx="66" cy="18" rx="8" ry="9" fill="#fffdf8"/></g>';
const face = '<circle cx="50" cy="50" r="34" fill="#ffd9a8"/><circle cx="38" cy="44" r="4" fill="#5b4636"/><circle cx="62" cy="44" r="4" fill="#5b4636"/><ellipse cx="28" cy="58" rx="9" ry="7" fill="#f7a8c4"/><ellipse cx="72" cy="58" rx="9" ry="7" fill="#f7a8c4"/><path d="M42 62 q4 5 8 0 q4 5 8 0" fill="none" stroke="#5b4636" stroke-width="3" stroke-linecap="round"/>';
const plate = '<ellipse cx="50" cy="60" rx="38" ry="22" fill="#fffdf8" stroke="#8fb8e6" stroke-width="4"/>'
  + '<circle cx="34" cy="56" r="9" fill="#a9e3d3"/><circle cx="42" cy="49" r="9" fill="#74c9b5"/><path d="M39 58 v10" stroke="#74c9b5" stroke-width="6" stroke-linecap="round"/>'
  + '<ellipse cx="64" cy="58" rx="14" ry="9" fill="#ffe39a"/><circle cx="64" cy="57" r="5" fill="#f2a65a"/>';

export const CUES = {
  scoop: wrap(bowl + spoon),
  chew: wrap(face),
  side: wrap(plate),
  rest: wrap(flower(36, 56, 2.6, '#cdb4f2') + flower(66, 44, 2, '#fbb4d3')),
  star: wrap(star(50, 52, 4.6, '#f8c65c')),
};
