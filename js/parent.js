// 부모 설정 화면 — 설정 칸, 소리 테스트, 백업·초기화 확인 단계 (저장은 storage.js, 파일 검사는 backup.js)

import { P } from './phrases.js';
import * as S from './storage.js';
import * as A from './audio.js';
import * as W from './wakelock.js';
import * as B from './backup.js';
import { dayKey, shouldOfferGraduation, stageOf } from './growth.js';
import { getFriend, readyFriends } from './friends/index.js';
import { renderFriend } from './draw/stage.js';
import { KIDS, renderKid } from './draw/kids.js';
import { factLine } from './speech.js';

const TEST_TOKS = [0, 0.6, 1.2];   // 소리 테스트 "똑" 3번 (초)
const TEST_VOICE_MS = 1800;
const $ = (id) => document.getElementById(id);

let deps = null;       // app.js가 넘겨주는 것: { show, bindHold, onClose, now, buddyName, devBuddy, minuteChoices }
let ask = null;        // 지금 묻고 있는 확인 { noteId, lines, again, doLabel, run: 결과 문구를 돌려줌 }
let voiceTimer = 0;

// 여러 개 중 하나 고르는 버튼 줄. items: [값, 글자]
export function renderChoiceRow(box, items, current, onPick) {
  box.replaceChildren(...items.map(([value, text]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.className = value === current ? 'choice on' : 'choice';
    b.setAttribute('aria-pressed', String(value === current));
    b.addEventListener('click', () => onPick(value));
    return b;
  }));
}

function setText(id, text) {
  $(id).textContent = text;
  $(id).hidden = !text;
}

// 바꾸는 즉시 저장하고 저장된 값으로 다시 그린다 → 실패하면 화면도 옛 값으로 돌아간다
function save(patch) {
  S.saveProfile({ ...S.loadProfile(), ...patch });
  render();
}
// 별명은 다른 버튼을 누르는 순간 확정되기도 한다. 그때 버튼을 다시 그리면 누른 것이 사라지므로 안내만 갱신
function saveNickname(e) {
  S.saveProfile({ ...S.loadProfile(), nickname: S.cleanNickname(e.target.value) });
  e.target.value = S.loadProfile().nickname;
  renderNotices(S.recordState() === 'unreadable');
}
const saveRhythm = (patch) => save({ rhythm: { ...S.loadProfile().rhythm, ...patch } });

// 입력 중이던 별명을 확정한다 (아이패드는 버튼을 눌러도 입력 칸이 안 닫힐 수 있음)
const commitInput = () => $('p-nickname').blur();

function render() {
  const p = S.loadProfile();
  const locked = S.recordState() === 'unreadable';
  renderNotices(locked);
  $('p-settings').disabled = locked;
  $('p-export').disabled = locked;
  $('p-grad').hidden = locked || !shouldOfferGraduation(p);
  // 입력 중인 별명은 다른 설정을 바꿔도 지우지 않는다
  if (document.activeElement !== $('p-nickname')) $('p-nickname').value = p.nickname;
  $('p-voice').checked = p.voiceCount;
  $('p-star').checked = p.starSound;
  renderKids(p);
  renderBuddies(p);
  renderRhythm(p.rhythm);
  renderChoiceRow($('p-minutes'), deps.minuteChoices.map((m) => [m, P.minutes(m)]), S.loadMinutes(),
    (m) => { S.saveMinutes(m); render(); });
}

function renderNotices(locked) {
  const list = [];
  if (locked) list.push(P.recordUnreadable);
  else if (S.hasWriteFailed()) list.push(P.saveFail);
  if (!W.isSupported()) list.push(P.wakeLockNote);
  $('p-notices').replaceChildren(...list.map((text) => {
    const el = document.createElement('p');
    el.className = 'notice';
    el.textContent = text;
    return el;
  }));
}

function renderKids(p) {
  renderChoiceRow($('p-kids'), [...KIDS.map((id) => [id, P.kidNames[id]]), [null, P.kidNone]], p.kid, (kid) => save({ kid }));
  KIDS.forEach((id, i) => $('p-kids').children[i].insertAdjacentHTML('afterbegin', renderKid(id, 'stand', p.looks[id])));
}

function renderBuddies(p) {
  const ids = [...readyFriends(), ...(deps.devBuddy ? [deps.devBuddy] : [])];
  renderChoiceRow($('p-buddies'), ids.map((id) => [id, deps.buddyName(id)]), p.activeBuddy,
    (id) => { save({ activeBuddy: id }); A.playMelody(getFriend(id)?.sound); });
  // 이름 위에 지금 단계의 모습을 얹는다 (처음 고르는 종은 아기)
  [...$('p-buddies').children].forEach((b, i) => {
    b.insertAdjacentHTML('afterbegin', renderFriend(getFriend(ids[i]), stageOf(p.buddies[ids[i]]?.meals ?? 0), p.buddies[ids[i]]?.outfit));
  });
  $('p-buddy-fact').textContent = factLine(getFriend(p.activeBuddy));
  $('p-buddy-note').textContent = ids.length ? P.buddyKeep : P.buddyEmpty;
}

function renderRhythm(r) {
  $('p-bpm').value = r.bpm;
  $('p-beats').value = r.beats;
  $('p-bpm-text').textContent = P.bpmValue(r.bpm);
  $('p-beats-text').textContent = P.beatsValue(r.beats);
  const items = [['always', P.freqAlways], ['sometimes', P.freqSometimes], ['off', P.freqOff]];
  renderChoiceRow($('p-freq'), items, r.frequency, (frequency) => saveRhythm({ frequency }));
}

// ── 소리 테스트 (spec §6-4) ──

function stopSound() {
  clearTimeout(voiceTimer);
  A.cancelScheduled();
  A.stopSpeaking();
}

function testSound() {
  stopSound();
  if (!A.isAvailable()) return setText('p-sound-note', P.soundUnavailable);
  setText('p-sound-note', P.soundHint);
  A.scheduleToks(TEST_TOKS);
  if (!S.loadProfile().voiceCount) return;
  voiceTimer = setTimeout(() => { if (!A.speak(P.voiceKkok)) A.playVoiceSubstitute(); }, TEST_VOICE_MS);
}

// ── 내보내기 ──

function download(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// 다시 불러올 수 있는지 먼저 검사한 파일만 내려준다
function exportFile() {
  commitInput();
  try {
    const data = S.exportData();
    const text = data && B.buildBackup(data);
    if (!text || !B.parseBackup(text, { allowTest: Boolean(deps.devBuddy) }).ok) throw new Error('invalid');
    download(P.backupFileName(dayKey(deps.now()).replaceAll('-', '')), text);
    setText('p-backup-note', P.exportDone);
  } catch { setText('p-backup-note', P.exportFail); }
}

// ── 불러오기·초기화: 확인 1(계속하기) → 확인 2(3초 누르기) ──

async function readBackup(file) {
  if (file.size > B.MAX_BACKUP_BYTES) return { ok: false, reason: 'damaged' };
  try {
    return B.parseBackup(await file.text(), { allowTest: Boolean(deps.devBuddy) });
  } catch { return { ok: false, reason: 'damaged' }; }
}

async function onFilePicked() {
  const file = $('p-file').files[0];
  if (!file) return;
  const r = await readBackup(file);
  $('p-file').value = '';               // 같은 파일을 다시 골라도 동작하게
  if ($('parent').hidden) return;       // 읽는 사이 설정을 닫았으면 묻지 않는다
  if (!r.ok) return setText('p-backup-note', r.reason === 'version' ? P.importVersion : P.importDamaged);
  const { nickname } = r.data.profiles[0];
  // 지금 기기의 별명은 보이지 않는다 — 두 아이를 나란히 놓지 않기 (concept §2-5)
  openAsk({
    lines: [P.importFile(file.name), nickname && P.importNickname(nickname), P.importAsk, P.backupFirst],
    again: P.importAskAgain,
    doLabel: P.importDo,
    noteId: 'p-backup-note',
    run: () => (S.replaceData(r.data) ? P.importDone : P.importFail),
  });
}

function askReset() {
  openAsk({
    lines: [P.resetAsk, P.backupFirst],
    again: P.resetAskAgain,
    doLabel: P.resetDo,
    noteId: 'p-reset-note',
    run: () => (S.resetAll() ? P.resetDone : P.resetFail),
  });
}

function renderAsk(lines, second) {
  $('ask-lines').replaceChildren(...lines.filter(Boolean).map((text) => {
    const el = document.createElement('p');
    el.textContent = text;
    return el;
  }));
  $('ask-next').hidden = second;
  $('ask-do').hidden = !second;
}

function openAsk(next) {
  commitInput();
  clearNotes();
  ask = next;
  $('ask-do').textContent = ask.doLabel;
  renderAsk(ask.lines, false);
  deps.show('ask');
}

// 설정으로 돌아가며 눌렀던 칸(결과 문구 자리)이 보이게 한다
function closeAsk() {
  const card = $(ask.noteId).parentElement;
  ask = null;
  render();
  deps.show('parent');
  card.scrollIntoView({ block: 'center' });
}

function runAsk() {
  if (!ask) return;
  setText(ask.noteId, ask.run());
  closeAsk();
}

// ── 열기·닫기 ──

function clearNotes() {
  for (const id of ['p-sound-note', 'p-backup-note', 'p-reset-note']) setText(id, '');
}

export function openParent() {
  clearNotes();
  render();
  deps.show('parent');
  scrollTo(0, 0);
}

function closeParent() {
  commitInput();
  stopSound();
  deps.onClose();
}

function bindSettings() {
  $('p-nickname').maxLength = S.NICKNAME_MAX;
  $('p-nickname').addEventListener('change', saveNickname);
  $('p-voice').addEventListener('change', (e) => save({ voiceCount: e.target.checked }));
  $('p-star').addEventListener('change', (e) => { save({ starSound: e.target.checked }); if (e.target.checked) A.playStar(); });
  $('p-bpm').addEventListener('input', (e) => { $('p-bpm-text').textContent = P.bpmValue(e.target.value); });
  $('p-beats').addEventListener('input', (e) => { $('p-beats-text').textContent = P.beatsValue(e.target.value); });
  $('p-bpm').addEventListener('change', (e) => saveRhythm({ bpm: Number(e.target.value) }));
  $('p-beats').addEventListener('change', (e) => saveRhythm({ beats: Number(e.target.value) }));
}

export function initParent(d) {
  deps = d;
  bindSettings();
  $('gear').setAttribute('aria-label', P.parentOpen);
  deps.bindHold($('gear'), openParent);
  $('p-close').addEventListener('click', closeParent);
  $('p-sound').addEventListener('click', testSound);
  $('p-export').addEventListener('click', exportFile);
  $('p-import').addEventListener('click', () => $('p-file').click());
  $('p-file').addEventListener('change', onFilePicked);
  $('p-reset').addEventListener('click', askReset);
  $('ask-next').addEventListener('click', () => renderAsk([ask.again], true));
  $('ask-cancel').addEventListener('click', closeAsk);
  deps.bindHold($('ask-do'), runAsk);
  $('p-grad-ok').addEventListener('click', () => save({ graduationOffered: true }));
  $('p-grad-next').addEventListener('click', () => {
    save({ graduationOffered: true });
    $('p-buddy-card').scrollIntoView();
  });
}
