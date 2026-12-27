// 소풍 마을과 옷 입히기 화면 (DOM) — 단계가 한 번이라도 오른 친구가 모인다. 식사 중에는 열 수 없다

import { P } from './phrases.js';
import * as S from './storage.js';
import { isGrown, stageOf } from './growth.js';
import { getFriend } from './friends/index.js';
import { renderFriend, renderItem } from './draw/stage.js';
import { ITEMS, toggleItem } from './draw/outfits.js';

const $ = (id) => document.getElementById(id);
let deps = null;       // app.js가 넘겨주는 것: { show, goHome }
let current = null;    // 옷을 입히는 친구 id

const villagers = (p) => Object.keys(p.buddies).filter((id) => getFriend(id) && isGrown(p.buddies[id]?.meals));
export const hasVillage = (p) => villagers(p).length > 0;

const portrait = (p, id) => renderFriend(getFriend(id), stageOf(p.buddies[id].meals), p.buddies[id].outfit);

function picButton(svg, text, onPick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.innerHTML = svg;
  b.append(text);
  b.addEventListener('click', onPick);
  return b;
}

// 횟수나 순서 비교는 보이지 않는다 — 이름과 모습만
function openVillage() {
  const p = S.loadProfile();
  $('v-friends').replaceChildren(...villagers(p).map((id) =>
    picButton(portrait(p, id), getFriend(id).nickname, () => openDress(id))));
  deps.show('village');
  scrollTo(0, 0);
}

function openDress(id) {
  current = id;
  renderDress();
  deps.show('dress');
  scrollTo(0, 0);
}

function renderDress() {
  const p = S.loadProfile();
  const { outfit } = p.buddies[current];
  $('d-friend').innerHTML = portrait(p, current);
  $('d-items').replaceChildren(...ITEMS.map((it) => {
    const b = picButton(renderItem(it, getFriend(current)), P.outfitItems[it.id], () => wear(it));
    const on = outfit?.[it.slot] === it.id;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    return b;
  }));
}

// 고르는 즉시 저장한다. 저장에 실패하면 화면도 옛 모습 그대로 (안내는 부모 화면)
function wear(it) {
  const p = S.loadProfile();
  const buddy = p.buddies[current];
  S.saveProfile({ ...p, buddies: { ...p.buddies, [current]: { ...buddy, outfit: toggleItem(buddy.outfit, it) } } });
  renderDress();
}

export function initVillage(d) {
  deps = d;
  $('to-village').addEventListener('click', openVillage);
  $('v-home').addEventListener('click', () => deps.goHome());
  $('d-done').addEventListener('click', openVillage);
}
