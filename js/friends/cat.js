// 고양이 냥냥이 — 삼색 무늬 얼굴 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const ear = (fill) => `<path d="M56 78 C50 56 50 36 56 32 C66 32 82 44 90 56Z" fill="url(#${fill})"/><path d="M61 66 C58 54 58 46 60 43 C66 44 75 51 79 57Z" fill="url(#pink)"/>`;
const whiskers = '<path d="M62 106 L40 101 M62 112 L39 113 M64 118 L43 125" stroke="#b99c86" stroke-width="2" stroke-linecap="round"/>';
const blouse = `${D.tee('#fffaf5')}<path d="M100 150 V172" stroke="#ecd9e6" stroke-width="2"/><circle cx="100" cy="158" r="2" fill="#f08fb9"/><circle cx="100" cy="167" r="2" fill="#f08fb9"/>`
  + `${D.skirt('url(#pink)')}<path d="M76 168 L62 209 M88 168 L82 213 M100 168 V214 M112 168 L118 213 M124 168 L138 209" stroke="#e58bb2" stroke-width="1.8" opacity=".65"/><path d="M71 163 Q100 168 129 163 L129.5 170 Q100 175 70.5 170Z" fill="#f08fb9"/>`;

export const cat = {
  id: 'cat', group: 'home', nickname: '냥냥이', realName: '고양이',
  fact: '수염으로 좁은 길을 느낄 수 있어요', factReviewed: true,
  catchphrase: '냐옹!', motion: 'sway',
  sound: [[523, 784, 0, 0.22], [784, 494, 0.22, 0.4]],
  colors: {
    fur: ['#fffdf9', '#fdf2e6', '#eed8c2'], furFar: ['#f4e5d5', '#ead5c0', '#dcc2a8'],
    orange: ['#ffcf96', '#f5b06a', '#e0924a'], cocoa: ['#94796c', '#785f54', '#604a41'],
  },
  stageOverrides: { baby: { accessory: 0.75 }, child: { accessory: 0.88 } },
  svg: {
    defs: `<clipPath id="headClip"><path d="${D.HEAD_PATH}"/></clipPath><clipPath id="bodyClip"><path d="${D.BODY_PATH}"/></clipPath>`,
    head: `${D.shape(D.HEAD_PATH, 'fur')}<g clip-path="url(#headClip)"><path d="M40 40 H92 C94 62 88 76 72 80 C62 82 54 80 46 84Z" fill="url(#orange)"/><path d="M108 40 H160 V88 C146 84 132 84 122 76 C110 68 108 56 108 40Z" fill="url(#cocoa)"/></g>`,
    eyes: [[79, 97], [121, 97]],
    face: `${D.blush(112)}<path d="M95.5 106 h9 q1.5 0 .5 1.8 l-3.7 3.6 q-1.3 1.2 -2.6 0 l-3.7 -3.6 q-1 -1.8 .5 -1.800Z" fill="#f28fb5"/>${D.mouth(113, '#8a6450')}`,
    body: `${D.shape(D.BODY_PATH, 'fur')}<g clip-path="url(#bodyClip)"><ellipse cx="64" cy="176" rx="14" ry="20" fill="url(#orange)"/><ellipse cx="138" cy="198" rx="17" ry="18" fill="url(#cocoa)"/></g>${D.belly('#fffdf9')}`,
    limbs: { legs: D.feet('fur', '#dcc2a8'), arm: D.arm('fur', '#dfc6ac') },
    tail: [{ x: 134, y: 202, d: '<path d="M132 204 C166 208 172 176 158 164 C150 156 148 146 156 138" fill="none" stroke="#f5b06a" stroke-width="12" stroke-linecap="round"/><path d="M152 152 C149 146 151 142 156 138" fill="none" stroke="#785f54" stroke-width="12" stroke-linecap="round"/>' }],
    accessory: {
      back: [{ x: 74, y: 66, d: ear('orange') }, { x: 126, y: 66, d: D.mirror(ear('cocoa')) }],
      front: [{ x: 64, y: 112, d: whiskers }, { x: 136, y: 112, d: D.mirror(whiskers) }],
    },
    quad: {
      near: 'fur', far: 'furFar',
      tail: '<path d="M42 176 C16 176 12 152 24 142 C32 135 32 126 26 118" fill="none" stroke="#f5b06a" stroke-width="12" stroke-linecap="round"/><path d="M29 130 C30 125 28 121 26 118" fill="none" stroke="#785f54" stroke-width="12" stroke-linecap="round"/>',
      mark: '<path d="M44 162 C56 150 76 150 82 154 C84 170 66 180 52 178 C42 176 40 168 44 162Z" fill="url(#orange)"/><path d="M92 152 C104 151 114 152 120 153 C120 168 104 174 96 168 C90 164 90 156 92 152Z" fill="url(#cocoa)"/>',
    },
  },
  wear: {
    child: { neck: '<path d="M68 130 C82 142 118 142 132 130 L133 138 C118 150 82 150 67 138Z" fill="url(#lilac)"/><circle cx="100" cy="151" r="8" fill="url(#sun)"/><path d="M93.5 150 h13 M100 152.5 v4" stroke="#c8903a" stroke-width="1.8" stroke-linecap="round"/>' },
    adult: {
      legs: D.shoes('fur', '#fffaf5', 'lilac', D.strap('#9a7cd0')),
      body: blouse,
      sleeve: D.sleeve('#fffaf5', '#f6a3c6'),
      over: '<path d="M100 145 C90 134 80 138 81 146 C82 154 92 154 100 148 C108 154 118 154 119 146 C120 138 110 134 100 145Z" fill="url(#lilac)"/><path d="M97 149 L92 162 M103 149 L108 162" stroke="#b79be6" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="146.5" r="4" fill="#fffaf5"/>',
      head: `<g fill="none" stroke="#9a7cd0" stroke-width="3"><circle cx="79" cy="97" r="15"/><circle cx="121" cy="97" r="15"/><path d="M94 95 q6 -4 12 0"/></g>${D.flower(134, 62, 1.2, '#fbb4d3')}${D.star(146, 78, 0.8, '#ffd873')}`,
    },
  },
};
