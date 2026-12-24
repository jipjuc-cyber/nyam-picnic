// 토끼 깡총이 — 얼굴·귀·무늬 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const ear = (fill) => `<path d="M70 66 C50 40 50 0 66 -8 C84 -12 94 24 92 62Z" fill="url(#${fill})"/><path d="M73 56 C61 36 60 10 68 4 C78 2 84 28 83 54Z" fill="url(#pink)"/>`;
const dress = '<path d="M80 134 C90 143 110 143 120 134 C127 152 136 178 151 206 C136 217 64 217 49 206 C64 178 73 152 80 134Z" fill="url(#lilac)"/>'
  + '<path d="M49 206 q5.7 8 11.3 2.5 q5.7 8 11.3 1.5 q5.7 8 11.3 1 q5.7 8 11.3 .5 q5.7 7 11.3 0 q5.7 7 11.3 -.5 q5.7 7 11.3 -1.5 q5.7 6 11.3 -1.5 q5.7 4 11.7 -2 L149 201 C134 211 66 211 51 201Z" fill="#fffaf5"/>'
  + '<path d="M71 164 C88 171 112 171 129 164 L131 171 C112 178 88 178 69 171Z" fill="#fbc4da"/>'
  + [[78, 188], [96, 194], [116, 190], [132, 194], [66, 198]].map(([x, y]) => D.flower(x, y, 0.42, '#fff7fb', '#f8c65c')).join('');

export const rabbit = {
  id: 'rabbit', group: 'zoo', nickname: '깡총이', realName: '토끼',
  fact: '긴 귀로 작은 소리도 잘 들어요', factReviewed: true,
  catchphrase: '깡총!', motion: 'jump',
  sound: [[660, 660, 0, 0.12], [990, 990, 0.16, 0.2]],
  colors: {
    fur: ['#fffdf9', '#fbefe0', '#ecd3b8'], furFar: ['#f3e2cd', '#ead2b6', '#dcbd9d'],
    brown: ['#e9bd8f', '#d9a472', '#c48c5b'],
  },
  stageOverrides: { baby: { accessory: 0.66 }, child: { accessory: 0.82 } },   // 더 짧으면 고양이처럼 보인다
  svg: {
    defs: `<clipPath id="headClip"><path d="${D.HEAD_PATH}"/></clipPath><clipPath id="bodyClip"><path d="${D.BODY_PATH}"/></clipPath>`,
    head: `${D.shape(D.HEAD_PATH, 'fur')}<g clip-path="url(#headClip)"><path d="M112 40 C117 62 105 74 107 90 C109 108 124 118 146 116 L170 110 L170 40Z" fill="url(#brown)"/></g>`,
    eyes: [[80, 96], [120, 96]],
    face: `${D.blush(111)}<ellipse cx="100" cy="112" rx="15" ry="11" fill="#fffdf9"/><path d="M95.5 104 h9 q1.5 0 .5 1.8 l-3.7 4 q-1.3 1.2 -2.6 0 l-3.7 -4 q-1 -1.8 .5 -1.8Z" fill="#f28fb5"/>${D.mouth(112, '#8a6450')}`,
    body: `${D.shape(D.BODY_PATH, 'fur')}<g clip-path="url(#bodyClip)"><ellipse cx="137" cy="186" rx="17" ry="21" fill="url(#brown)"/></g>${D.belly('#fffdf9')}`,
    limbs: { legs: D.feet('fur', '#dcbd9d'), arm: D.arm('fur', '#e0c3a2') },
    tail: [{ x: 134, y: 196, d: '<circle cx="140" cy="194" r="13" fill="url(#fur)"/>' }],
    accessory: {
      back: [
        { x: 80, y: 64, d: `<g transform="rotate(-6 80 64)">${ear('fur')}</g>` },
        { x: 120, y: 64, d: `<g transform="rotate(6 120 64)">${D.mirror(ear('brown'))}</g>` },
      ],
      front: [],
    },
    quad: {
      near: 'fur', far: 'furFar', tail: '<circle cx="34" cy="170" r="14" fill="url(#fur)"/>',
      mark: '<path d="M52 157 C64 150 88 150 92 156 C94 172 74 182 60 176 C50 172 46 162 52 157Z" fill="url(#brown)"/>',
    },
  },
  wear: {
    child: { head: D.flower(66, 68, 1.25, '#cdb4f2') },
    adult: {
      legs: D.shoes('fur', '#ffffff', 'lilac', D.strap('#9a7cd0')),
      body: dress,
      sleeve: D.sleeve('url(#lilac)', '#fffaf5'),
      over: D.collar('#fffaf5', '#e5d6f5', '#f9a9cb'),
      head: `<path d="M57 72 C72 47 128 47 143 72" fill="none" stroke="#bfa3ea" stroke-width="8" stroke-linecap="round"/>${D.flower(66, 64, 1.5, '#fbb4d3')}${D.flower(81, 54, 1.05, '#fffaf5')}${D.flower(56, 78, 0.95, '#ffe39a', '#f3a95f')}`,
    },
  },
};
