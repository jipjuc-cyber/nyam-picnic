// 강아지 멍구 — 얼굴·귀·무늬 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const PAW = '#fffaf0';
const ear = '<path d="M74 60 C56 50 38 70 35 98 C33 120 46 130 57 118 C68 104 72 88 79 74 C82 67 80 63 74 60Z" fill="url(#choco)"/><path d="M57 70 C48 78 44 92 44.5 104" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="5" stroke-linecap="round"/>';
const outfit = `${D.tee('#fffaf5')}<path d="M74 146 C88 152 112 152 126 146 M72 156 C88 162 112 162 128 156" stroke="#f9b6d0" stroke-width="4" fill="none"/>${D.skirt('url(#denim)')}`
  + '<path d="M80 162 L76 138 L83 137 L88 163Z M120 162 L124 138 L117 137 L112 163Z" fill="#7aa6dc"/><circle cx="84" cy="164" r="3.2" fill="url(#sun)"/><circle cx="116" cy="164" r="3.2" fill="url(#sun)"/>'
  + `<path d="M89 170 h22 v7 q0 7 -11 7 q-11 0 -11 -7Z" fill="#7aa6dc" stroke="#dcebfb" stroke-width="1.3" stroke-dasharray="2.5 2"/><path d="M54 203 C68 211 132 211 146 203" stroke="#dcebfb" stroke-width="1.5" stroke-dasharray="3 2.4" fill="none"/>${D.star(100, 176, 0.5, '#ffe39a')}`;

export const dog = {
  id: 'dog', group: 'home', nickname: '멍구', realName: '강아지',
  fact: '냄새를 아주 잘 맡아요', factReviewed: true,
  catchphrase: '멍멍!', motion: 'bounce',
  sound: [[440, 330, 0, 0.12], [440, 330, 0.2, 0.14]],
  colors: {
    fur: ['#fffdf8', '#fcf0df', '#ecd2b0'], caramel: ['#f3c890', '#e3aa6a', '#c98a4c'],
    caramelFar: ['#dba56b', '#cb9154', '#b87c42'], choco: ['#b98560', '#9c6a48', '#7f5338'],
  },
  stageOverrides: { baby: { accessory: 0.62 }, child: { accessory: 0.76 }, adult: { accessory: 0.88 } },
  svg: {
    head: `${D.shape(D.HEAD_PATH, 'caramel')}<path d="M100 51 C108 64 108 78 111 88 C118 100 132 104 131 116 C126 130 112 135 100 135 C88 135 74 130 69 116 C68 104 82 100 89 88 C92 78 92 64 100 51Z" fill="url(#fur)"/>`,
    eyes: [[80, 95], [120, 95]],
    face: `${D.blush(112)}<path d="M76 79 q5 -4 9 -1 M124 79 q-5 -4 -9 -1" stroke="#a8713f" stroke-width="2.6" stroke-linecap="round" fill="none"/><ellipse cx="100" cy="105" rx="7.5" ry="5.5" fill="#5b4034"/><ellipse cx="98" cy="103" rx="2.4" ry="1.4" fill="#fff" opacity=".7"/><path d="M95.5 118 q4.5 9 9 0Z" fill="#f59bbd"/><path d="M100 110 v3" stroke="#7a5642" stroke-width="2.2"/>${D.mouth(114, '#7a5642')}`,
    body: `${D.shape(D.BODY_PATH, 'caramel')}<path d="M100 130 C116 134 123 162 121 188 C119 208 110 216 100 216 C90 216 81 208 79 188 C77 162 84 134 100 130Z" fill="url(#fur)"/>`,
    limbs: { legs: D.feet('fur', '#d9b88f'), arm: D.arm('caramel', '#c98a4c', PAW) },
    tail: [{ x: 134, y: 196, d: `<path d="M130 202 C152 202 168 184 162 160 C158 150 148 154 149 163 C151 176 144 184 130 186Z" fill="url(#caramel)"/><path d="M162 160 C158 150 148 154 149 163 C150 168 160 168 162.5 165Z" fill="${PAW}"/>` }],
    accessory: { back: [], front: [{ x: 58, y: 64, d: ear }, { x: 142, y: 64, d: D.mirror(ear) }] },
    quad: {
      near: 'caramel', far: 'caramelFar', paw: PAW,
      tail: `<path d="M46 178 C24 176 12 158 18 140 C22 131 32 135 31 144 C30 156 38 162 52 164Z" fill="url(#caramel)"/><path d="M18 140 C22 131 32 135 31 144 C30.8 148 30.9 149 31 150 C27 152 20 151 17 148 C16.8 145 17 143 18 140Z" fill="${PAW}"/>`,
      mark: `<path d="M58 208 C70 192 118 192 134 205 C122 208 108 208 92 208 C78 208 66 208 58 208Z" fill="${PAW}"/>`,
    },
  },
  wear: {
    child: { neck: D.bandana('mint', '#fffaf5') },
    adult: {
      legs: D.shoes('caramel', '#fffaf5', 'mint', D.laces('#fff')),
      body: outfit,
      sleeve: `${D.sleeve('#fffaf5', '#f9b6d0')}<path d="M65 151 q10 6 25 2" stroke="#f9b6d0" stroke-width="3" fill="none"/>`,
      head: `${D.sunglasses('#f08fb9')}${D.star(146, 82, 0.95, '#ffd873')}${D.flower(151, 97, 0.75, '#fffaf5', '#f9a9cb')}`,
    },
  },
};
