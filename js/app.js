// 화면 전환·이벤트 연결 — 계산은 timer.js·rhythm.js, 저장은 storage.js, 소리는 audio.js에 맡긴다

import { P, pickFresh } from './phrases.js';
import { biteTalk, factLine } from './speech.js';
import * as T from './timer.js';
import * as R from './rhythm.js';
import { SPOONS, makePlan, spoonAt } from './spoon.js';
import { CUES } from './draw/cues.js';
import * as S from './storage.js';
import * as A from './audio.js';
import * as W from './wakelock.js';
import { devParam, devMeals, makeClock } from './dev.js';
import * as G from './growth.js';
import * as F from './finish.js';
import { initVillage } from './village.js';
import { initCloset } from './closet.js';
import { initParent, renderChoiceRow } from './parent.js';
import { pictureOf, renderFriend } from './draw/stage.js';
import { kidPictures, renderKid } from './draw/kids.js';
import { getFriend } from './friends/index.js';

const HOLD_MS = 3000;
const GULP_MS = 1500;
const TICK_MS = 250;
const TWINKLE_MS = 2500;
const LATE_MS = 1500;    // 꼭꼭 단계에 이보다 늦게 들어오면 박자를 시작하지 않는다
const AFTER_END_SOUND = 2;   // 끝 소리가 지난 뒤(초) 자란 단짝의 등장 음
const GATHER_MS = 1600;      // 끝 화면에서 별이 모이는 시간 (style.css의 gather와 맞춘다)
const MINUTE_CHOICES = [20, 25, 30, 35, 40, 45, 50, 55, 60];
const SLOW = {};               // shown에 넣는 표시: 천천히 머무는 중
const $ = (id) => document.getElementById(id);

let session = null;
let tickId = 0;
let minutes = S.loadMinutes();
let cfg = null;          // 이번 소풍의 리듬 설정
let plan = null;         // 이번 소풍의 숟가락 계획 (spoon.js)
let shown = null;        // 지금 화면에 보이는 숟가락 단계
let beat = null;         // 진행 중인 박자
let later = 0;
let endTimer = 0;
let recentCheers = [];
let recentLines = [];
let buddyStage = null;   // 이번 소풍 단짝의 단계 (단짝 없으면 null)

// ?fast=N 배속 시계 (localhost 전용). 세션 계산은 모두 now()로
// ponytail: 배속 중 새로고침하면 시계가 실제 시각부터 다시 시작해 진행이 0으로 보인다 — 개발 전용이라 둠
const now = makeClock(Number(devParam('fast')));

function devMinutes() {
  const m = Number(devParam('min'));
  return m > 0 ? m : null;
}

const inRange = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

// 프로필의 리듬 설정 (값 검증은 storage.js) + localhost 개발 파라미터
function rhythmSettings() {
  const p = S.loadProfile();
  const cfg = { ...p.rhythm, voice: p.voiceCount, starSound: p.starSound };
  const freq = devParam('freq');
  if (S.FREQUENCIES.includes(freq)) cfg.frequency = freq;
  if (devParam('voice') === '1') cfg.voice = true;
  const bpm = Number(devParam('bpm'));
  if (inRange(bpm, 50, 90)) cfg.bpm = bpm;
  const beats = Number(devParam('beats'));
  if (inRange(beats, 5, 15)) cfg.beats = beats;
  return cfg;
}

function show(id) {
  for (const el of document.querySelectorAll('.screen')) el.hidden = el.id !== id;
}

function fillPhrases() {
  document.title = P.appTitle;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = P[el.dataset.t];
}

function renderChoices() {
  renderChoiceRow($('minutes'), MINUTE_CHOICES.map((m) => [m, P.minutes(m)]), minutes,
    (m) => { minutes = m; S.saveMinutes(m); renderChoices(); });
}

function startTicking() {
  clearInterval(tickId);
  tickId = setInterval(renderRun, TICK_MS);
  renderRun();
}

function enterRun() {
  const five = T.fiveLeftPosition(session.durationMs);
  $('sign-five').hidden = five === null;
  if (five !== null) $('sign-five').style.setProperty('--p', five);
  const profile = S.loadProfile();
  buddyStage = stageOfBuddy(profile, session.buddyId);
  paintBuddy($('walker'), session.buddyId, mealsOf(profile, session.buddyId), outfitOf(profile, session.buddyId));
  paintKid(profile);
  cfg = rhythmSettings();
  plan = makePlan(session.durationMs, R.rhythmLengthMs(cfg.bpm, cfg.beats) + GULP_MS);
  clearSpoon();
  renderStars(spoonAt(plan, T.activeElapsedMs(session, now())).done, false);
  show('run');
  W.keepAwake();
  startTicking();
}

// 0.25초마다 now()로 처음부터 다시 계산한다 (누적 카운트 없음)
function renderRun() {
  const t = now();
  if (T.isFinished(session, t)) return showEnd();
  const p = T.progress(session, t);
  const left = T.remainingMs(session, t);
  for (const id of ['walker', 'kid']) $(id).style.setProperty('--p', p);
  $('remain').textContent = P.remaining(Math.ceil(left / 60000));
  $('sign-half').classList.toggle('on', p >= 0.5);
  $('sign-five').classList.toggle('on', left <= T.FIVE_MIN_MS);
  const paused = T.isPaused(session);
  $('pause').textContent = paused ? P.resume : P.pause;
  $('paused-note').hidden = !paused;
  $('slow').hidden = paused;
  if (T.isHeld(session, t)) renderSlow();
  else if (!paused) renderSpoon(T.activeElapsedMs(session, t));
}

function startSession() {
  const mins = devMinutes() ?? minutes;
  session = T.createSession(now(), mins * 60000, 'p1', S.loadProfile().activeBuddy);
  S.saveSession(session);
  enterRun();
  $('walker').classList.add('hello');   // 시작할 때만 인사 (새로고침으로 이어질 때는 없음)
  A.playMelody(getFriend(session.buddyId)?.sound);
}

function togglePause() {
  const t = now();
  if (T.isPaused(session)) {
    session = T.resume(session, t);
  } else {
    clearSpoon();
    session = T.pause(session, t);
  }
  S.saveSession(session);
  renderRun();
}

// 아이가 아직 먹는 중일 때 부모가 누른다: 지금 숟가락이 30초 길어진다
function slowDown() {
  if (!session) return;
  session = T.slowDown(session, now());
  S.saveSession(session);
  renderRun();
}

// 끝 화면은 하나뿐 — 시간 종료든 소풍 마치기든 같은 인사 (spec §6-2)
// 끝 처리(세션 삭제 → 횟수 저장)는 finish.js. 성장 인정 여부는 아이에게 표시하지 않는다
function showEnd() {
  if (!session) return;   // 시간 종료와 소풍 마치기가 겹쳐도 한 번만
  clearInterval(tickId);
  clearSpoon();
  A.playEnd();
  W.release();
  session = null;
  renderEnd(F.finishMeal(now()));
  show('end');
}

// 식사 전 모습에 별이 모인 뒤 → 자란 모습으로 바뀐다. 별은 인정 여부와 상관없이 늘 같다
function renderEnd(r) {
  $('buddy-line').textContent = r?.buddyId ? buddyLine(r) : '';
  const w = $('end-walker');
  $('end-kid').innerHTML = kidArt(r?.profile, 'wave');
  const after = mealsOf(r?.profile, r?.buddyId);
  const before = after - (r?.counted ? 1 : 0);
  w.classList.remove('sparkle');
  paintBuddy(w, r?.buddyId, before, outfitOf(r?.profile, r?.buddyId));
  w.insertAdjacentHTML('beforeend', gatherStars());
  w.classList.add('hello');
  clearTimeout(endTimer);
  if (r?.counted) endTimer = setTimeout(() => growTo(w, r, after), GATHER_MS);
}

function gatherStars() {
  const each = (_, i) => `<span style="--a:${(360 / SPOONS) * i}deg">${CUES.star}</span>`;
  return `<div class="gather">${Array.from({ length: SPOONS }, each).join('')}</div>`;
}

function growTo(w, r, meals) {
  if (!r.stageUp) return w.style.setProperty('--size', G.sizeOf(meals));   // 조금 커진다 (움직임은 style.css)
  paintBuddy(w, r.buddyId, meals, outfitOf(r.profile, r.buddyId));
  w.classList.add('hello');
  playGrowth(w, r, G.stageOf(meals));
}

// 단계가 오른 식사에만 1회: 이전 모습이 사라지며 새 모습이 커진다 (움직임은 style.css)
function playGrowth(w, r, stage) {
  const before = renderFriend(getFriend(r.buddyId), G.STAGE_BEFORE[stage], outfitOf(r.profile, r.buddyId));
  if (before) w.insertAdjacentHTML('afterbegin', `<div class="was">${before}</div>`);
  restartClass(w, 'sparkle');
  A.playMelody(getFriend(r.buddyId)?.sound, AFTER_END_SOUND - GATHER_MS / 1000);
}

const mealsOf = (profile, id) => profile?.buddies?.[id]?.meals ?? 0;
const outfitOf = (profile, id) => profile?.buddies?.[id]?.outfit;

// 단짝 그림을 넣는다. 그림이 없는 단짝(시험 친구·모르는 종)은 기본 동그라미 그대로
function paintBuddy(el, id, meals, outfit) {
  const art = renderFriend(getFriend(id), G.stageOf(meals), outfit);
  el.innerHTML = art;
  el.classList.toggle('art', Boolean(art));
  el.classList.remove('hello');
  el.style.setProperty('--size', G.sizeOf(meals));
  el.dataset.motion = getFriend(id)?.motion ?? 'bounce';
  if (art) fetchAhead(id, G.stageOf(meals + 1));
}

// 소풍길의 아이. 손 흔드는 모습은 끝 화면에서 쓰니 미리 받아 둔다
let aheadKid = [];
const kidArt = (p, pose) => renderKid(p?.kid, pose, p?.looks[p.kid]);
function paintKid(p) {
  const art = kidArt(p, 'walk');
  $('kid').innerHTML = art;
  $('path').classList.toggle('with-kid', Boolean(art));
  aheadKid = kidPictures(p.kid, 'wave', p.looks[p.kid]).map((src) => Object.assign(new Image(), { src }));
}

// 식사가 끝나 단계가 오를 때 새 모습이 늦게 뜨지 않게 미리 받아 둔다
let ahead = null;
function fetchAhead(id, stage) {
  ahead = new Image();
  ahead.src = pictureOf(id, stage);
}

// 단계가 오르면 새 말투 첫 대사, 아니면 최근 3개를 뺀 공용 대사
function buddyLine(r) {
  const lines = P.stageLines[stageOfBuddy(r.profile, r.buddyId)];
  if (r.stageUp) return lines[0];
  const line = pickFresh(lines, recentLines, Math.random);
  recentLines = [...recentLines, line].slice(-3);
  return line;
}

function stageOfBuddy(profile, id) {
  return id ? G.stageOf(mealsOf(profile, id)) : null;
}

const buddyName = (id) => (id === 'test' ? P.testBuddyName : getFriend(id)?.nickname ?? id);

// 처음 화면으로 갈 때 아직 못 본 졸업 증서가 있으면 먼저 보여준다
function goHome() {
  clearTimeout(endTimer);
  const p = S.loadProfile();
  if (p.activeBuddy && G.needsCertificate(p, p.activeBuddy)) return showCert(p);
  renderChoices();
  $('pick-buddy').hidden = Boolean(p.activeBuddy);
  show('ready');
}

// 증서를 화면에 띄운 뒤에 "봤다"를 저장 → 띄우기 전에 꺼지면 다음에 다시 뜬다
function showCert(p) {
  const d = new Date(now());
  $('cert-to').hidden = !p.nickname;
  $('cert-to').textContent = P.certTo(p.nickname);
  $('cert-buddy').innerHTML = kidArt(p, 'stand') + renderFriend(getFriend(p.activeBuddy), 'adult', outfitOf(p, p.activeBuddy));
  $('cert-from').textContent = P.certFrom(buddyName(p.activeBuddy));
  $('cert-fact').textContent = factLine(getFriend(p.activeBuddy));
  $('cert-date').textContent = P.certDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
  show('cert');
  S.saveProfile(G.markCertificateSeen(p, p.activeBuddy));
}

// ── 한 숟가락: 시간이 지나면 저절로 넘어간다 (계산은 spoon.js) ──

function say(text) { $('bubble').textContent = text; }

function renderDots(total, filled) {
  $('dots').replaceChildren(...Array.from({ length: total }, (_, i) => {
    const d = document.createElement('span');
    d.className = i < filled ? 'dot on' : 'dot';
    return d;
  }));
}

function renderStars(done, fresh) {
  $('stars').innerHTML = Array.from({ length: SPOONS }, (_, i) =>
    `<span class="${i < done ? 'on' : ''}${fresh && i === done - 1 ? ' new' : ''}">${CUES.star}</span>`).join('');
}

// 0.25초마다 불린다. 숟가락이나 단계가 바뀐 때만 화면을 바꾼다
function renderSpoon(elapsed) {
  const s = spoonAt(plan, elapsed);
  if (shown?.done === s.done && shown.step === s.step) return;
  const next = shown && shown !== SLOW && s.done === shown.done + 1;   // 새로고침·앱 전환 뒤 건너뛴 별은 조용히 켠다
  shown = s;
  stopChew();
  renderStars(s.done, next);
  if (next) twinkle(); else enterPhase(s);
}

// 머무는 동안: 박자를 멈추고 꽃 그림. 끝나면 하던 단계로 돌아간다
function renderSlow() {
  if (shown === SLOW) return;
  stopChew();
  shown = SLOW;
  renderStars(spoonAt(plan, T.activeElapsedMs(session, now())).done, false);
  $('cue').innerHTML = CUES.rest;
  say(P.slowNote);
}

// 별이 켜지면 잠깐 반짝인 뒤 다음 숟가락으로
function twinkle() {
  $('cue').innerHTML = CUES.star;
  say(P.twinkle);
  if (cfg.starSound && !document.hidden) A.playStar();
  restartClass($('walker'), 'twinkle');
  const s = shown;
  later = setTimeout(() => enterPhase(s), TWINKLE_MS);
}

function enterPhase({ phase, offset }) {
  $('cue').innerHTML = CUES[phase];
  if (phase === 'chew') return startChew(offset);
  say(phase === 'rest' ? restTalk() : P[phase]);
}

// 이미 한참 지난 꼭꼭(새로고침·다시 걷기)이나 안 보이는 화면에서는 박자 없이 그림만
function startChew(offset) {
  say(P.chew);
  if (offset > LATE_MS || document.hidden || !R.shouldRunRhythm(cfg.frequency, Math.random)) return;
  renderDots(cfg.beats, 0);
  A.scheduleToks(R.beatTimes(cfg.bpm, cfg.beats).map((ms) => ms / 1000));
  beat = { t0: performance.now(), shown: 0, raf: requestAnimationFrame(rhythmFrame) };
}

// 소리는 오디오 시계로 한 번에 예약하고, 화면은 경과 시간으로 판정한다
function rhythmFrame() {
  const elapsed = performance.now() - beat.t0;
  const n = R.beatsDone(elapsed, cfg.bpm, cfg.beats);
  if (n > beat.shown) {
    beat.shown = n;
    renderDots(cfg.beats, n);
    if (R.beatView(n, buddyStage, Math.random).hop) restartClass($('walker'), 'hop');   // 놓친 박자는 통통만 생략
    if (cfg.voice && R.voiceOnBeat(n - 1, cfg.bpm) && !A.speak(P.voiceKkok)) A.playVoiceSubstitute();
  }
  if (elapsed >= R.rhythmLengthMs(cfg.bpm, cfg.beats)) { beat = null; return say(P.gulp); }
  beat.raf = requestAnimationFrame(rhythmFrame);
}

// 한 번짜리 움직임을 처음부터 다시 (반복 애니메이션 아님)
function restartClass(el, name) {
  el.classList.remove(name);
  void el.offsetWidth;
  el.classList.add(name);
}

function restTalk() {
  const { line, text } = biteTalk({ stage: buddyStage, friend: getFriend(session?.buddyId), recent: recentCheers, rand: Math.random });
  recentCheers = [...recentCheers, line].slice(-3);
  return text;
}

// 단계가 바뀌거나 쉬거나 끝날 때: 예약된 소리·점을 치운다
function stopChew() {
  clearTimeout(later);
  if (beat) {
    cancelAnimationFrame(beat.raf);
    A.cancelScheduled();
    A.stopSpeaking();
    beat = null;
  }
  renderDots(0, 0);
}

function clearSpoon() {
  stopChew();
  shown = null;
  say('');
  $('cue').innerHTML = '';
}

// 3초 꾹 누르기 — 중간에 떼면 아무 일도 없다
function bindHold(btn, onDone) {
  let timer = 0, raf = 0;
  const cancel = () => {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    btn.style.setProperty('--hold', 0);
  };
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    cancel();
    const t0 = Date.now();
    const draw = () => {
      btn.style.setProperty('--hold', Math.min(1, (Date.now() - t0) / HOLD_MS));
      raf = requestAnimationFrame(draw);
    };
    draw();
    timer = setTimeout(() => { cancel(); onDone(); }, HOLD_MS);
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) btn.addEventListener(ev, cancel);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}

function resumeSaved() {
  const saved = S.loadSession();
  if (!saved) return false;
  if (T.isStale(saved, now())) { S.clearSession(); return false; }
  session = saved;
  enterRun();
  return true;
}

// ?buddy=test 개발 모드 (localhost 전용): 가짜 단짝을 nyam.dev.* 에서만 키운다
function setupDevBuddy() {
  if (devParam('buddy') !== 'test') return;
  S.useDevStorage(true);
  const p = S.loadProfile();
  p.activeBuddy = 'test';
  const n = devMeals();
  if (n !== null) p.buddies = { ...p.buddies, test: { ...p.buddies.test, meals: n, certificateSeen: false } };
  S.saveProfile(p);
}

// 설정에서 바뀐 시간·단짝을 다시 읽고 처음 화면으로
function closeParent() {
  minutes = S.loadMinutes();
  goHome();
}

function setupParent() {
  initParent({
    show, bindHold, now, buddyName,
    onClose: closeParent,
    devBuddy: devParam('buddy') === 'test' ? 'test' : null,
    minuteChoices: MINUTE_CHOICES,
  });
}

function boot() {
  S.ensureSchema();
  setupDevBuddy();
  fillPhrases();
  $('start').addEventListener('click', startSession);
  $('home').addEventListener('click', goHome);
  $('cert-home').addEventListener('click', goHome);
  setupParent();
  initVillage({ show, goHome });
  initCloset({ show, goHome });
  bindHold($('slow'), slowDown);
  bindHold($('pause'), togglePause);
  bindHold($('finish'), showEnd);
  // 소리는 터치 안에서만 열린다 — 새로고침으로 이어진 세션도 첫 터치에 열림
  for (const ev of ['click', 'touchend']) document.addEventListener(ev, A.unlock, true);
  // 앱 전환 후 돌아오면 바로 다시 계산
  document.addEventListener('visibilitychange', () => { if (session && !document.hidden) renderRun(); });
  if (!resumeSaved()) goHome();
}

boot();
