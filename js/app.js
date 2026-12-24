// 화면 전환·이벤트 연결 — 계산은 timer.js·rhythm.js, 저장은 storage.js, 소리는 audio.js에 맡긴다

import { P, pickFresh } from './phrases.js';
import { biteTalk, factLine } from './speech.js';
import * as T from './timer.js';
import * as R from './rhythm.js';
import * as S from './storage.js';
import * as A from './audio.js';
import * as W from './wakelock.js';
import { devParam, devMeals, makeClock } from './dev.js';
import * as G from './growth.js';
import * as F from './finish.js';
import { initParent, renderChoiceRow } from './parent.js';
import { renderFriend } from './draw/stage.js';
import { getFriend } from './friends/index.js';

const HOLD_MS = 3000;
const CHEW_MS = 4000;    // 리듬 꺼진 입이 쉬는 시간 (spec §6-3)
const GULP_MS = 1500;
const AFTER_END_SOUND = 2;   // 끝 소리가 지난 뒤(초) 자란 단짝의 등장 음
const MINUTE_CHOICES = [30, 35, 40, 45, 50, 55, 60];
const $ = (id) => document.getElementById(id);

let session = null;
let tickId = 0;
let minutes = S.loadMinutes();
let bite = null;         // 지금 진행 중인 한 입 (리듬 또는 씹는 중)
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
  const cfg = { ...p.rhythm, voice: p.voiceCount };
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
  tickId = setInterval(renderRun, 1000);
  renderRun();
}

function enterRun() {
  const five = T.fiveLeftPosition(session.durationMs);
  $('sign-five').hidden = five === null;
  if (five !== null) $('sign-five').style.setProperty('--p', five);
  buddyStage = stageOfBuddy(S.loadProfile(), session.buddyId);
  paintBuddy($('walker'), session.buddyId, buddyStage);
  resetBiteView();
  show('run');
  W.keepAwake();
  startTicking();
}

// 매 초 now()로 처음부터 다시 계산한다 (누적 카운트 없음)
function renderRun() {
  const t = now();
  if (T.isFinished(session, t)) return showEnd();
  const p = T.progress(session, t);
  const left = T.remainingMs(session, t);
  $('walker').style.setProperty('--p', p);
  $('remain').textContent = P.remaining(Math.ceil(left / 60000));
  $('sign-half').classList.toggle('on', p >= 0.5);
  $('sign-five').classList.toggle('on', left <= T.FIVE_MIN_MS);
  const paused = T.isPaused(session);
  $('pause').textContent = paused ? P.resume : P.pause;
  $('paused-note').hidden = !paused;
  $('nyam').hidden = paused;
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
    cancelBite();
    session = T.pause(session, t);
  }
  S.saveSession(session);
  renderRun();
}

// 끝 화면은 하나뿐 — 시간 종료든 소풍 마치기든 같은 인사 (spec §6-2)
// 끝 처리(세션 삭제 → 횟수 저장)는 finish.js. 성장 인정 여부는 아이에게 표시하지 않는다
function showEnd() {
  if (!session) return;   // 시간 종료와 소풍 마치기가 겹쳐도 한 번만
  clearInterval(tickId);
  cancelBite();
  A.playEnd();
  W.release();
  session = null;
  renderEnd(F.finishMeal(now()));
  show('end');
}

function renderEnd(r) {
  $('buddy-line').textContent = r?.buddyId ? buddyLine(r) : '';
  const w = $('end-walker');
  const stage = r ? stageOfBuddy(r.profile, r.buddyId) : null;
  w.classList.remove('sparkle');
  paintBuddy(w, r?.buddyId, stage);
  w.classList.add('hello');
  if (r?.stageUp) playGrowth(w, r, stage);
}

// 단계가 오른 식사에만 1회: 이전 모습이 사라지며 새 모습이 커진다 (움직임은 style.css)
function playGrowth(w, r, stage) {
  const before = renderFriend(getFriend(r.buddyId), G.STAGE_BEFORE[stage]);
  if (before) w.insertAdjacentHTML('afterbegin', `<div class="was">${before}</div>`);
  void w.offsetWidth;
  w.classList.add('sparkle');
  A.playMelody(getFriend(r.buddyId)?.sound, AFTER_END_SOUND);
}

// 단짝 그림을 넣는다. 그림이 없는 단짝(시험 친구·모르는 종)은 기본 동그라미 그대로
function paintBuddy(el, id, stage) {
  const art = renderFriend(getFriend(id), stage);
  el.innerHTML = art;
  el.classList.toggle('art', Boolean(art));
  el.classList.remove('hello');
  el.dataset.motion = getFriend(id)?.motion ?? 'bounce';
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
  return id ? G.stageOf(profile.buddies?.[id]?.meals ?? 0) : null;
}

const buddyName = (id) => (id === 'test' ? P.testBuddyName : getFriend(id)?.nickname ?? id);

// 처음 화면으로 갈 때 아직 못 본 졸업 증서가 있으면 먼저 보여준다
function goHome() {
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
  $('cert-buddy').innerHTML = renderFriend(getFriend(p.activeBuddy), 'adult');
  $('cert-from').textContent = P.certFrom(buddyName(p.activeBuddy));
  $('cert-fact').textContent = factLine(getFriend(p.activeBuddy));
  $('cert-date').textContent = P.certDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
  show('cert');
  S.saveProfile(G.markCertificateSeen(p, p.activeBuddy));
}

// ── 한 입: 냠 → (리듬 → 꿀꺽 → 응원) 또는 (4초 씹는 중) ──

function say(text) { $('bubble').textContent = text; }

function renderDots(total, filled) {
  $('dots').replaceChildren(...Array.from({ length: total }, (_, i) => {
    const d = document.createElement('span');
    d.className = i < filled ? 'dot on' : 'dot';
    return d;
  }));
}

function resetBiteView() {
  renderDots(0, 0);
  say('');
  $('nyam').disabled = false;
}

function onNyam() {
  if (bite || !session || T.isPaused(session)) return;
  const cfg = rhythmSettings();
  $('nyam').disabled = true;
  say('');
  if (R.shouldRunRhythm(cfg.frequency, Math.random)) startRhythm(cfg);
  else startChew();
}

function startChew() {
  renderDots(0, 0);
  say(P.chewing);
  bite = { timer: setTimeout(() => { say(''); endBite(); }, CHEW_MS) };
}

// 소리는 오디오 시계로 한 번에 예약하고, 화면은 경과 시간으로 판정한다
function startRhythm(cfg) {
  renderDots(cfg.beats, 0);
  A.scheduleToks(R.beatTimes(cfg.bpm, cfg.beats).map((ms) => ms / 1000));
  bite = { cfg, t0: performance.now(), shown: 0, raf: 0, timer: 0 };
  bite.raf = requestAnimationFrame(rhythmFrame);
}

function rhythmFrame() {
  const { cfg, t0 } = bite;
  const elapsed = performance.now() - t0;
  const n = R.beatsDone(elapsed, cfg.bpm, cfg.beats);
  if (n > bite.shown) {
    bite.shown = n;
    renderDots(cfg.beats, n);
    if (R.beatView(n, buddyStage, Math.random).hop) hop();   // 놓친 박자는 통통만 생략
    if (cfg.voice && R.voiceOnBeat(n - 1, cfg.bpm) && !A.speak(P.voiceKkok)) A.playVoiceSubstitute();
  }
  if (elapsed >= R.rhythmLengthMs(cfg.bpm, cfg.beats)) return finishRhythm();
  bite.raf = requestAnimationFrame(rhythmFrame);
}

// 박자마다 단짝이 한 번 통통 (반복 애니메이션 아님)
function hop() {
  const w = $('walker');
  w.classList.remove('hop');
  void w.offsetWidth;
  w.classList.add('hop');
}

function finishRhythm() {
  say(P.gulp);
  bite.timer = setTimeout(() => { cheer(); endBite(); }, GULP_MS);
}

function cheer() {
  const { line, text } = biteTalk({ stage: buddyStage, friend: getFriend(session?.buddyId), recent: recentCheers, rand: Math.random });
  recentCheers = [...recentCheers, line].slice(-3);
  say(text);
}

function endBite() {
  bite = null;
  $('nyam').disabled = false;
}

// 일시정지·끝: 예약 소리 정지, 점 초기화, 말풍선 지움. 꿀꺽·응원 없음
function cancelBite() {
  if (!bite) return;
  cancelAnimationFrame(bite.raf);
  clearTimeout(bite.timer);
  A.cancelScheduled();
  A.stopSpeaking();
  bite = null;
  resetBiteView();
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
  $('nyam').addEventListener('click', onNyam);
  setupParent();
  bindHold($('pause'), togglePause);
  bindHold($('finish'), showEnd);
  // 소리는 터치 안에서만 열린다 — 새로고침으로 이어진 세션도 첫 터치에 열림
  for (const ev of ['click', 'touchend']) document.addEventListener(ev, A.unlock, true);
  // 앱 전환 후 돌아오면 바로 다시 계산
  document.addEventListener('visibilitychange', () => { if (session && !document.hidden) renderRun(); });
  if (!resumeSaved()) goHome();
}

boot();
