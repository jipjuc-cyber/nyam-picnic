// 수탉 꼬끼오 — 얼굴·볏·꼬리깃 한 벌과 단계별 꾸밈 (아기는 두 발 병아리)

import * as D from '../draw/parts.js';

const comb = '<path d="M76 62 C66 44 76 32 86 42 C86 24 104 20 106 38 C116 28 130 38 122 60 C108 68 90 68 76 62Z" fill="url(#comb)"/>';
// 턱볏: 부리 아래 물방울 두 개 (하나면 혀처럼 보인다)
const wattle = [91, 109].map((x) => `<path d="M${x} 112 C${x - 8} 122 ${x - 7} 133 ${x} 133 C${x + 7} 133 ${x + 8} 122 ${x} 112Z" fill="url(#comb)"/>`).join('');
const feather = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`;
const plume = feather('M130 200 C158 200 170 182 166 158', '#74c9b5') + feather('M130 194 C150 190 156 170 148 148', '#b79be6') + feather('M130 206 C160 212 180 202 184 184', '#f8b45c');
const wing = '<path d="M80 144 C62 146 53 170 61 187 C66 188 70 185 72 181 C76 183 80 179 80 174 C86 168 88 160 87 152 C88 146 85 143 80 144Z" fill="url(#butter)"/><path d="M68 154 C60 166 57 178 61 187 C66 188 70 185 72 181 C76 183 80 179 80 174 C84 169 86 162 86.5 154" fill="none" stroke="#e5b659" stroke-width="1.6" stroke-linecap="round"/>';
const leg = (x) => `<path d="M${x} 200 V219 M${x - 9} 223 L${x} 217 L${x + 9} 223 M${x} 217 V224" stroke="#f0a04b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const outfit = `${D.tee('#fffaf5')}<path d="M70 172 L130 172 C137 186 140 198 139 209 L104 209 L100 198 L96 209 L61 209 C60 198 63 186 70 172Z" fill="url(#denim)"/><path d="M63 204 h32 M105 204 h32" stroke="#dcebfb" stroke-width="2.6"/>`
  + '<path d="M80 133 L90 134 L100 160 L110 134 L120 133 C128 146 131 162 131 180 L106 180 L100 174 L94 180 L69 180 C69 162 72 146 80 133Z" fill="url(#lilac)"/><circle cx="100" cy="166" r="2.4" fill="#ffe39a"/><path d="M112 162 h12" stroke="#efe6fb" stroke-width="2.6" stroke-linecap="round"/>';

export const rooster = {
  id: 'rooster', group: 'home', nickname: '꼬끼오', realName: '닭',
  fact: '수탉은 아침에 "꼬끼오" 하고 울어요', factReviewed: true,
  catchphrase: '꼬끼오!', motion: 'jump',
  sound: [[523, 523, 0, 0.14], [659, 659, 0.17, 0.14], [784, 784, 0.34, 0.3], [659, 523, 0.66, 0.4]],
  colors: {
    butter: ['#fff6cf', '#ffe596', '#f3c763'], comb: ['#ffc48a', '#f9a45c', '#ea8b3e'],
  },
  stageOverrides: { baby: { accessory: 0.3 }, child: { accessory: 0.72 } },
  svg: {
    head: D.shape(D.HEAD_PATH, 'butter'),
    eyes: [[78, 94], [122, 94]],
    face: `${D.blush(110)}<path d="M86 107 Q100 95 114 107 Q100 121 86 107Z" fill="#f6ab55"/><path d="M87 107 Q100 112 113 107" stroke="#d9862f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    body: `<path d="M100 122 C128 122 144 154 141 180 C138 202 120 211 100 211 C80 211 62 202 59 180 C56 154 72 122 100 122Z" fill="url(#butter)"/>${D.belly('#fffbe8').replace('184', '176')}`,
    limbs: { legs: leg(84) + leg(116), arm: wing },
    tail: [{ x: 132, y: 198, d: plume }],
    accessory: { back: [{ x: 100, y: 60, d: comb }], front: [{ x: 100, y: 107, d: wattle }] },
    babyBody: {
      head: [8, 26], shadow: 44,
      body: `${leg(84)}${leg(112)}<path d="M58 180 C44 172 40 164 44 158 C54 158 62 164 68 172Z" fill="url(#butter)"/><ellipse cx="98" cy="182" rx="42" ry="32" fill="url(#butter)"/><ellipse cx="106" cy="190" rx="24" ry="20" fill="#fffbe8" opacity=".8"/><path d="M58 176 C54 192 66 204 80 200 C86 192 82 178 72 172Z" fill="#f9d678"/>`,
    },
  },
  wear: {
    child: { neck: D.bandana('denim', '#fffaf5') },
    adult: {
      legs: D.shoes('comb', '#fffaf5', 'lilac', D.laces('#fff')),
      body: outfit,
      sleeve: D.sleeve('#fffaf5', '#d9c6f5'),
      over: '<path d="M100 144 C89 133 79 137 80 145 C81 154 91 154 100 147 C109 154 119 154 120 145 C121 137 111 133 100 144Z" fill="#f08fb9"/><circle cx="100" cy="145.5" r="4" fill="#fffaf5"/>',
      head: `${D.flower(62, 68, 1.35, '#fbb4d3')}${D.flower(53, 82, 0.9, '#fffaf5')}${D.star(76, 60, 0.65, '#fffaf0')}`,
    },
  },
};
