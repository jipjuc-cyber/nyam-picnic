// 동물 그림(img/friends) + 단계 + 옷 → SVG 글자 (순수 함수, 화면은 app.js·parent.js·village.js가 맡는다)

import * as D from './parts.js';
import { wornItems } from './outfits.js';

export const STAGES = ['baby', 'child', 'adult'];
const BOX = 'x="0" y="-36" width="200" height="272"';   // 그림 파일이 덮는 자리. 발바닥 높이는 226 (tools/cutout.py)

export const pictureOf = (id, stage) => `img/friends/${id}-${stage}.webp`;

// 옷 그림의 기준점: 이 점이 동물의 모자·눈·목·손 자리에 오게 옮긴다
const PIN = { head: [100, 60], eyes: [100, 95], neck: [100, 133], hand: [65, 178] };
const SIZE = { head: 0.9, eyes: 0.85, neck: 0.83, hand: 0.8 };
const EYE_GAP = 24;   // 안경 그림의 가운데에서 알까지

function spotOf(fit, place) {
  if (place === 'hand') return fit.hand;
  return [100, { head: fit.top, eyes: fit.eye[1], neck: fit.neck }[place]];
}

function putOn(fit, { place, art }) {
  const [x, y] = spotOf(fit, place), [px, py] = PIN[place], k = SIZE[place];
  const wide = place === 'eyes' ? fit.eye[0] / EYE_GAP : k;   // 안경알이 두 눈 가운데에 오게
  return `<g transform="translate(${x} ${y}) scale(${wide} ${k}) translate(${-px} ${-py})">${art}</g>`;
}

// 한 화면에 여러 그림을 놓아도 색 이름(id)이 겹치지 않게 번호를 붙인다
let serial = 0;
function uniqueIds(text) {
  serial += 1;
  return text.replace(/ id="(\w+)"/g, ` id="$1-${serial}"`).replace(/url\(#(\w+)\)/g, `url(#$1-${serial})`);
}

// 뿔이나 긴 코처럼 옷보다 앞에 있어야 하는 부분만 한 번 더 그린다
const inFront = (picture, path) => `<clipPath id="front"><path d="${path}"/></clipPath><g clip-path="url(#front)">${picture}</g>`;

// 아기는 옷을 입지 않는다 (fit에 자리가 없다)
export function renderFriend(friend, stage, outfit = null) {
  if (!friend || !STAGES.includes(stage)) return '';
  const fit = friend.fit[stage];
  const dress = fit ? wornItems(outfit).map((it) => putOn(fit, it)).join('') : '';
  const picture = `<image href="${pictureOf(friend.id, stage)}" ${BOX}/>`;
  const front = dress && fit.front ? inFront(picture, fit.front) : '';
  return uniqueIds(`<svg viewBox="0 -36 200 272" aria-hidden="true"><defs>${D.COMMON_DEFS}</defs>`
    + `${D.shadow(stage === 'baby' ? 62 : 50)}<g class="g-body">${picture}${dress}${front}</g></svg>`);
}

// 옷 고르는 버튼에 보일 물건 하나
export const renderItem = (it) =>
  uniqueIds(`<svg viewBox="${it.box}" aria-hidden="true"><defs>${D.COMMON_DEFS}</defs>${it.art}</svg>`);
