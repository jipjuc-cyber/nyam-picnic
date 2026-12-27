// 유니콘 — 얼굴·뿔·갈기 한 벌과 단계별 꾸밈 (상상 속 동물)

import * as D from '../draw/parts.js';

const horn = '<path d="M90 60 L98 14 Q100 9 102 14 L110 60 Q100 65 90 60Z" fill="url(#horn)"/><path d="M92 50 q9 4 17 -3 M94 39 q7 3 13 -3 M96 28 q4 2 8 -2" stroke="#efb650" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
const ear = '<path d="M64 66 C50 54 50 34 58 28 C70 34 80 46 80 60Z" fill="url(#milk)"/><path d="M66 60 C57 52 56 42 59 37 C67 42 73 50 73 57Z" fill="url(#pink)"/>';
// 갈기: 색이 다른 물결 다발. 뒤쪽은 머리 양옆으로, 앞머리는 이마 한쪽으로
const lock = (d, color) => `<path d="${d}" fill="${color}"/>`;
const mane = lock('M62 52 C34 54 28 84 38 98 C28 110 34 130 48 136 C44 122 58 116 56 98 C66 86 58 70 74 60Z', 'url(#mint)')
  + lock('M70 48 C46 48 40 72 48 88 C40 100 44 116 56 122 C56 106 64 100 62 86 C72 76 68 64 84 56Z', 'url(#lilac)');
const maneRight = lock('M136 54 C160 60 166 84 158 98 C166 110 162 126 150 132 C152 118 142 112 144 98 C136 84 142 72 126 62Z', 'url(#pink)');
const forelock = lock('M104 50 C84 46 64 56 58 78 C70 78 78 72 82 66 C82 72 80 76 78 80 C92 78 102 66 106 54Z', 'url(#lilac)')
  + lock('M100 51 C114 48 132 54 140 72 C128 74 116 68 112 60 C110 58 104 56 100 51Z', 'url(#pink)');
const tail = lock('M130 204 C150 210 172 196 168 172 C166 160 156 158 152 164 C158 178 146 190 130 192Z', 'url(#lilac)')
  + lock('M130 200 C146 200 158 186 154 168 C150 156 140 158 138 166 C142 178 138 186 128 190Z', 'url(#mint)')
  + lock('M130 206 C152 218 180 208 182 186 C180 178 172 178 168 184 C166 196 150 204 130 200Z', 'url(#pink)');
const hoof = [78, 122].map((x) => `<path d="M${x - 19} 217 a19 10.5 0 0 1 38 0 a19 10.5 0 0 1 -38 0Z" fill="url(#milk)"/><path d="M${x - 18} 220 a19 10.5 0 0 0 36 0 Q${x} 213 ${x - 18} 220Z" fill="#cdb4f2"/>`).join('');
const outfit = `${D.tee('#fffaf5')}${D.skirt('url(#mint)')}<path d="M57 201 Q100 215 143 201" fill="none" stroke="#fffaf5" stroke-width="4"/>`
  + '<path d="M70 163 Q100 170 130 163 L131 172 Q100 179 69 172Z" fill="#ffe39a"/>'
  + [[74, 190, 0.55], [100, 196, 0.7], [126, 190, 0.55]].map(([x, y, k]) => D.star(x, y, k, '#ffe39a')).join('');

export const unicorn = {
  id: 'unicorn', group: 'dream', nickname: '반짝이', realName: '유니콘',
  fact: '이야기 속에 사는 상상의 동물이에요', factReviewed: false,
  catchphrase: '반짝 히힝!', motion: 'jump',
  sound: [[784, 784, 0, 0.12], [988, 988, 0.13, 0.12], [1175, 1175, 0.26, 0.12], [1568, 1568, 0.39, 0.4]],
  colors: {
    milk: ['#ffffff', '#fbf4fd', '#e6d8f0'], milkFar: ['#f1e6f6', '#e5d6ee', '#d3c0e0'],
    horn: ['#fff6cf', '#ffe08a', '#f3bd55'],
  },
  stageOverrides: { baby: { accessory: 0.62 }, child: { accessory: 0.84 } },
  svg: {
    head: `${ear}${D.mirror(ear)}${D.shape(D.HEAD_PATH, 'milk')}`,
    eyes: [[79, 95], [121, 95]],
    face: `${D.blush(110)}<ellipse cx="100" cy="115" rx="23" ry="14" fill="#fff1f6"/><ellipse cx="92" cy="110" rx="2.2" ry="2.8" fill="#d9a5bd"/><ellipse cx="108" cy="110" rx="2.2" ry="2.8" fill="#d9a5bd"/>${D.mouth(117, '#8a6480')}`,
    body: `${D.shape(D.BODY_PATH, 'milk')}${D.belly('#ffffff')}${D.star(100, 186, 1, '#ffe39a')}`,
    limbs: { legs: hoof, arm: D.arm('milk', '#cbb6da', '#cdb4f2') },
    tail: [{ x: 134, y: 200, d: tail }],
    accessory: {
      back: [{ x: 66, y: 70, d: mane }, { x: 136, y: 70, d: maneRight }],
      front: [{ x: 100, y: 62, d: horn }, { x: 100, y: 56, d: forelock }],
    },
    quad: {
      near: 'milk', far: 'milkFar', paw: '#cdb4f2',
      tail: lock('M46 170 C22 160 8 176 12 200 C16 208 24 206 26 200 C24 188 32 180 46 182Z', 'url(#lilac)')
        + lock('M46 166 C24 150 6 160 4 182 C8 190 16 188 18 180 C20 170 32 168 46 176Z', 'url(#pink)')
        + lock('M46 174 C30 172 22 186 28 204 C34 210 40 206 38 198 C36 190 40 184 48 184Z', 'url(#mint)'),
      mark: '',
    },
  },
  wear: {
    child: { neck: `<path d="M66 128 C80 141 120 141 134 128 L135 135 C120 148 80 148 65 135Z" fill="url(#pink)"/>${D.star(100, 147, 1.1, '#f8c65c')}` },
    adult: {
      legs: D.shoes('milk', '#fffaf5', 'pink', D.strap('#e07fa9')),
      body: outfit,
      sleeve: D.sleeve('#fffaf5', '#a9e3d3'),
      over: `<path d="M100 145 C88 133 77 138 79 146 C80 155 91 154 100 148 C109 154 120 155 121 146 C123 138 112 133 100 145Z" fill="url(#pink)"/>${D.star(100, 146, 0.6, '#ffe39a')}`,
      head: `${D.flower(60, 72, 1.25, '#fbb4d3')}${D.flower(77, 60, 0.95, '#fffaf5')}${D.flower(123, 60, 0.95, '#fffaf5')}${D.flower(140, 72, 1.25, '#ffe39a', '#f3a95f')}`,
    },
  },
};
