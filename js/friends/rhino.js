// 코뿔소 뿔뿔이 — 얼굴·뿔 한 벌과 단계별 꾸밈

import * as D from '../draw/parts.js';

const horn = '<path d="M89 104 C90 90 95 76 101 70 C107 77 111 90 111 104 C104 108 96 108 89 104Z" fill="url(#horn)"/><path d="M92 98 q8 4 17 0 M94 90 q6 3 13 0" stroke="#e2cba6" stroke-width="1.6" fill="none"/>';
const smallHorn = '<path d="M94 74 C95 66 98 60 100.5 57 C104 61 106 67 106 74 C102 76 98 76 94 74Z" fill="url(#horn)"/>';
const ear = '<path d="M62 66 C48 60 44 42 52 36 C64 36 74 48 74 60Z" fill="url(#slate)"/><path d="M63 59 C55 54 53 46 56 42 C63 44 68 51 68 57Z" fill="url(#pink)"/>';
const overalls = `${D.tee('#fffaf5')}<path d="M73 148 C88 154 112 154 127 148 M71 158 C88 164 112 164 129 158" stroke="#ffe39a" stroke-width="4" fill="none"/>`
  + '<path d="M80 156 L120 156 L122 170 L133 176 C138 190 139 200 138 212 L104 212 L100 200 L96 212 L62 212 C61 200 62 190 67 176 L78 170Z" fill="url(#lilac)"/>'
  + `<path d="M81 158 L77 138 L84 137 L89 158Z M119 158 L123 138 L116 137 L111 158Z" fill="#b79be6"/><circle cx="85" cy="161" r="3" fill="url(#sun)"/><circle cx="115" cy="161" r="3" fill="url(#sun)"/>${D.flower(100, 176, 0.85, '#fffaf5')}<path d="M64 207 h32 M104 207 h32" stroke="#efe6fb" stroke-width="3"/>`;

export const rhino = {
  id: 'rhino', group: 'zoo', nickname: '뿔뿔이', realName: '코뿔소',
  fact: '코뿔소의 뿔은 우리 손톱과 비슷한 것으로 되어 있어요', factReviewed: true,
  catchphrase: '쿵쿵!', motion: 'squash',
  sound: [[196, 165, 0, 0.2], [196, 165, 0.3, 0.26]],
  colors: {
    slate: ['#dfe4f2', '#bfc8df', '#9ba7c6'], slateFar: ['#b9c3dc', '#a3aecb', '#8a96b6'],
    horn: ['#fffaf0', '#f7e8cd', '#e2cba6'],
  },
  stageOverrides: { baby: { accessory: 0.55 }, child: { accessory: 0.8 } },
  svg: {
    head: `${ear}${D.mirror(ear)}${D.shape(D.HEAD_PATH, 'slate')}`,
    eyes: [[74, 92], [126, 92]],
    face: `${D.blush(110)}<ellipse cx="100" cy="114" rx="31" ry="18" fill="#e9edf7"/><ellipse cx="82" cy="110" rx="2.8" ry="3.4" fill="#8a96b6"/><ellipse cx="118" cy="110" rx="2.8" ry="3.4" fill="#8a96b6"/>${D.mouth(120, '#66718f')}`,
    body: `${D.shape(D.BODY_PATH, 'slate')}${D.belly('#eef1f9')}`,
    limbs: { legs: D.feet('slate', '#8a96b6'), arm: D.arm('slate', '#8f9bbb') },
    tail: [{ x: 134, y: 200, d: '<path d="M132 202 C146 202 154 194 153 184" fill="none" stroke="#b1bbd6" stroke-width="6" stroke-linecap="round"/><ellipse cx="153" cy="180" rx="5" ry="7" fill="#8a96b6"/>' }],
    // 뿔은 얼굴 앞. 아기 때는 작은 돌기
    accessory: { back: [], front: [{ x: 100, y: 104, d: horn }, { x: 100, y: 74, d: smallHorn }] },
    accessoryOverFace: true,
    quad: {
      near: 'slate', far: 'slateFar',
      tail: '<path d="M40 170 C26 170 20 180 21 190" fill="none" stroke="#b1bbd6" stroke-width="6" stroke-linecap="round"/><ellipse cx="21" cy="194" rx="5" ry="7" fill="#8a96b6"/>',
      mark: '<path d="M74 156 C68 170 70 190 76 204" fill="none" stroke="#a3aecb" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>',
    },
  },
  wear: {
    child: { head: D.flower(66, 62, 1.15, '#fbb4d3') },
    adult: {
      legs: D.shoes('slate', '#fffaf5', 'sun', D.laces('#fff')),
      body: overalls,
      sleeve: D.sleeve('#fffaf5', '#ffe39a'),
      over: '<path d="M84 140 C100 162 122 176 136 184" fill="none" stroke="#f08fb9" stroke-width="3.4"/><rect x="124" y="180" width="26" height="21" rx="8" fill="url(#pink)"/><path d="M124 188 q13 8 26 0" fill="none" stroke="#fffaf5" stroke-width="2"/><circle cx="137" cy="192" r="2.8" fill="#fffaf5"/>',
      head: `<path d="M56 72 C68 38 132 38 144 72" fill="none" stroke="#f6a3c6" stroke-width="8" stroke-linecap="round"/><path d="M134 62 C122 46 108 52 112 62 C114 70 126 70 134 64 C142 74 154 74 155 65 C156 54 144 50 134 62Z" fill="#f08fb9"/><circle cx="134" cy="63" r="4.5" fill="#fffaf5"/>`,
    },
  },
};
