// 동물 그림 한 벌 + 단계 → SVG 글자 (순수 함수, 화면은 app.js·parent.js가 맡는다)

import * as D from './parts.js';
import { dressOf } from './outfits.js';

export const STAGES = ['baby', 'child', 'adult'];
const GROUND = 226, HIP = 214, NECK = 130;   // 그림 좌표: 발바닥 / 엉덩이 / 목

// all 전체 크기, 나머지는 부위별 배율. 얼굴·귀는 세 단계가 같은 그림을 쓴다 (spec §9-2)
export const RATIOS = {
  baby: { all: 0.8, head: 1.08, eye: 1.3, body: 1, limb: 1, accessory: 0.4 },
  child: { all: 0.85, head: 1.175, eye: 1.15, body: 0.875, limb: 0.8, accessory: 0.7 },
  adult: { all: 1, head: 1, eye: 1, body: 1, limb: 1, accessory: 1 },
};
export const ratiosOf = (friend, stage) => ({ ...RATIOS[stage], ...friend.stageOverrides?.[stage] });

const parts = (list, scale) => list.map((p) => D.at(p.x, p.y, scale, p.d)).join('');

// 직접 고른 것이 있으면 그 자리의 원래 꾸밈 대신 입는다
function headOf({ svg, wear }, stage, r, dress) {
  const acc = r.accessory;
  const eyes = `<g class="g-eyes">${svg.eyes.map(([x, y]) => D.at(x, y, r.eye / Math.sqrt(r.head), D.eye(x, y))).join('')}</g>`;
  const front = parts(svg.accessory.front, acc);
  const face = svg.accessoryOverFace ? svg.face + front : front + svg.face;   // 코뿔은 얼굴 앞에 온다
  const inner = parts(svg.accessory.back, acc) + svg.head + face + eyes + (dress?.head || (wear[stage]?.head ?? ''));
  return `<g class="g-head">${D.at(100, NECK, r.head, inner)}</g>`;   // g-… 는 인사 때 움직이는 부분 (style.css)
}

// 아기: 네 발로 걷는 몸 (네 발이 없는 종은 babyBody로 자기 몸을 준다)
function drawBaby(friend, r) {
  const { body, head = [38, 30], shadow = 72 } = friend.svg.babyBody ?? { body: D.quadBody(friend.svg.quad) };
  const long = friend.neckLength?.baby ?? 0;
  const neck = long ? `<g transform="translate(${head[0]} ${head[1] - long})">${friend.svg.neck(long)}</g>` : '';
  return D.shadow(shadow) + body + neck + `<g transform="translate(${head[0]} ${head[1] - long})">${headOf(friend, 'baby', r)}</g>`;
}

// 어린이·다 큼: 두 발로 선 몸. 옷을 입은 단계는 맨몸을 그리지 않는다 (틈으로 비치지 않게)
function drawUpright(friend, stage, r, dress) {
  const { svg } = friend;
  const wear = friend.wear[stage] ?? {};
  const lift = wear.legs ? 20 : 0;                          // 옷 입은 단계는 다리가 길다
  const wide = 1 - (1 - r.body) * 0.35;                     // 가로는 덜 줄여 홀쭉해지지 않게
  const inBody = (x) => `<g transform="translate(100 ${HIP - lift}) scale(${wide} ${r.body}) translate(-100 ${-HIP})">${x}</g>`;
  const limb = Math.min(1, (r.limb / r.body) * 1.05);
  const oneArm = D.at(74, 148, limb, svg.limbs.arm + (wear.sleeve ?? ''));
  const legs = wear.legs ?? D.at(100, GROUND, 1 - (1 - r.limb) * 0.55, svg.limbs.legs);
  const body = inBody(wear.body ?? svg.body);
  const long = friend.neckLength?.[stage] ?? 0;             // 목이 긴 종은 머리가 그만큼 위로
  const drop = (HIP - NECK) * (1 - r.body) - lift;
  const neck = long ? `<g transform="translate(0 ${drop - long})">${svg.neck(long)}</g>` : '';
  return D.shadow(52 * wide) + neck + inBody(`<g class="${svg.wings ? 'g-wings' : 'g-tail'}">${parts(svg.tail, r.accessory / Math.sqrt(r.body))}</g>`)
    + (wear.legs ? legs + body : body + legs)
    + inBody(`${oneArm}<g class="g-arm">${D.mirror(oneArm)}</g>` + (dress.neck ? '' : wear.over ?? '') + dress.hand)
    + `<g transform="translate(0 ${drop})">${dress.neck ? `<g transform="translate(0 ${friend.dressNeckY ?? 0})">${dress.neck}</g>` : wear.neck ?? ''}</g><g transform="translate(0 ${drop - long})">${headOf(friend, stage, r, dress)}</g>`;
}

// 한 화면에 여러 그림을 놓아도 색 이름(id)이 겹치지 않게 번호를 붙인다
let serial = 0;
function uniqueIds(text) {
  serial += 1;
  return text.replace(/ id="(\w+)"/g, ` id="$1-${serial}"`).replace(/url\(#(\w+)\)/g, `url(#$1-${serial})`);
}

export function renderFriend(friend, stage, outfit = null) {
  if (!friend || !STAGES.includes(stage)) return '';
  const r = ratiosOf(friend, stage);
  const defs = D.COMMON_DEFS + Object.entries(friend.colors).map(([id, c]) => D.radial(id, c)).join('') + (friend.svg.defs ?? '');
  const art = stage === 'baby' ? drawBaby(friend, r) : drawUpright(friend, stage, r, dressOf(friend, outfit));
  return uniqueIds(`<svg viewBox="0 -36 200 272" aria-hidden="true"><defs>${defs}</defs>${D.at(100, GROUND, r.all, art)}</svg>`);
}

// 옷 고르는 버튼에 보일 물건 하나
export const renderItem = (it, friend) =>
  uniqueIds(`<svg viewBox="${it.box}" aria-hidden="true"><defs>${D.COMMON_DEFS}</defs>${it.draw(friend)}</svg>`);
