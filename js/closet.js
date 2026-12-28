// 내 모습 꾸미기 화면 (DOM) — 함께 걷는 아이의 머리·원피스·구두 색. 식사 중에는 열 수 없다

import { P } from './phrases.js';
import * as S from './storage.js';
import { KIDS, LOOKS, SLOTS, lookOf, renderKid } from './draw/kids.js';

const SAVED_MS = 1200;
const $ = (id) => document.getElementById(id);
let deps = null;   // app.js가 넘겨주는 것: { show, goHome }

// 저장한 뒤 "저장했어요"를 잠깐 보여주고 돌아간다. 저장이 안 되면 그대로 머문다
export function saveAndLeave(noteId, leave) {
  const ok = S.saveProfile(S.loadProfile());
  $(noteId).textContent = ok ? P.saved : P.notSaved;
  if (ok) setTimeout(() => { $(noteId).textContent = ''; leave(); }, SAVED_MS);
}

function change(patch) {
  S.saveProfile({ ...S.loadProfile(), ...patch });
  render();
}

function wear(p, slot, color) {
  change({ looks: { ...p.looks, [p.kid]: { ...p.looks[p.kid], [slot]: color } } });
}

function resetLook() {
  const { kid, looks } = S.loadProfile();
  const { [kid]: gone, ...rest } = looks;
  change({ looks: rest });
}

function swatch(slot, color, on, onPick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = on ? 'swatch on' : 'swatch';
  b.style.background = LOOKS[slot][color];
  b.setAttribute('aria-label', P.lookColors[color]);
  b.setAttribute('aria-pressed', String(on));
  b.addEventListener('click', onPick);
  return b;
}

function row(p, slot) {
  const now = lookOf(p.kid, p.looks[p.kid]);
  const box = document.createElement('div');
  box.className = 'swatches';
  const title = document.createElement('h3');
  title.textContent = P.lookSlots[slot];
  box.replaceChildren(...Object.keys(LOOKS[slot]).map((c) => swatch(slot, c, now[slot] === c, () => wear(p, slot, c))));
  return [title, box];
}

// 아직 아이를 고르지 않았으면 먼저 고른다
function kidButtons() {
  return KIDS.map((kid) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.innerHTML = renderKid(kid, 'stand');
    b.append(P.kidNames[kid]);
    b.addEventListener('click', () => change({ kid }));
    return b;
  });
}

function render() {
  const p = S.loadProfile();
  const picked = KIDS.includes(p.kid);
  $('c-pick').replaceChildren(...(picked ? [] : kidButtons()));
  $('c-title').textContent = picked ? P.closet : P.closetPick;
  $('c-kid').innerHTML = renderKid(p.kid, 'stand', p.looks[p.kid]);
  $('c-rows').replaceChildren(...(picked ? SLOTS.flatMap((s) => row(p, s)) : []));
  $('c-reset').hidden = !picked;
  $('c-save').textContent = picked ? P.save : P.home;
}

export function initCloset(d) {
  deps = d;
  $('to-closet').addEventListener('click', () => { render(); deps.show('closet'); scrollTo(0, 0); });
  $('c-reset').addEventListener('click', resetLook);
  $('c-save').addEventListener('click', () => (S.loadProfile().kid ? saveAndLeave('c-note', deps.goHome) : deps.goHome()));
}
