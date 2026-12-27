// Web Audio 합성음과 음성 — 외부 음원 없음, 실패는 조용히 무시

// 최대 음량. 태블릿 최대 볼륨에서도 놀라지 않게 (tests/audio.test.js가 상한 확인)
export const MAX_GAIN = 0.2;
const RAMP_IN = 0.008;   // 소리 시작을 부드럽게 (초)

let ctx = null;
let pending = [];        // 예약된 소리 — 취소할 때 멈춘다

// 사용자 터치 안에서 불러야 소리가 열린다
export function unlock() {
  try {
    ctx ??= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch { ctx = null; }
  warmUpSpeech();
}

// 소리 기능이 열렸는지. 실제로 들렸는지는 알 수 없다 (무음 스위치·볼륨)
export const isAvailable = () => ctx !== null;

// 아이패드는 첫 음성을 터치 안에서 한 번 열어야 이후 말할 수 있다. 음성 목록도 미리 불러둔다
let speechWarm = false;
function warmUpSpeech() {
  if (speechWarm) return;
  try {
    speechSynthesis.getVoices();
    const u = new SpeechSynthesisUtterance('');
    u.volume = 0;
    speechSynthesis.speak(u);
    speechWarm = true;
  } catch { /* 음성 미지원 → 대체 효과음 */ }
}

// 한 음: 0에서 올렸다가 0으로 내린다 (뚝 끊기는 잡음 없음)
function tone(freq, at, length, peak = MAX_GAIN, type = 'sine', toFreq = freq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (toFreq !== freq) osc.frequency.exponentialRampToValueAtTime(toFreq, at + length);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(Math.min(peak, MAX_GAIN), at + RAMP_IN);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  gain.gain.linearRampToValueAtTime(0, at + length + 0.01);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.02);
  return osc;
}

// "똑" 소리를 오디오 시계로 한꺼번에 예약 (offsetsSec: 지금부터 몇 초 뒤)
export function scheduleToks(offsetsSec) {
  try {
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    pending = offsetsSec.map((s) => tone(880, now + s, 0.09));
  } catch { /* 소리 실패는 무시 */ }
}

export function cancelScheduled() {
  for (const osc of pending) { try { osc.stop(); } catch { /* 이미 끝남 */ } }
  pending = [];
}

// 끝 소리: 낮은 음부터 세 음, 천천히 사라짐
export function playEnd() {
  try {
    if (!ctx) return;
    const now = ctx.currentTime + 0.05;
    [523, 659, 784].forEach((f, i) => tone(f, now + i * 0.28, 1.2, MAX_GAIN * 0.8));
  } catch { /* 무시 */ }
}

// 별이 켜질 때 "띵": 작고 맑은 두 음
export function playStar() {
  try {
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    tone(1047, now, 0.5, MAX_GAIN * 0.5);
    tone(1568, now + 0.09, 0.7, MAX_GAIN * 0.4);
  } catch { /* 소리 실패는 무시 */ }
}

// 동물마다 다른 등장 음. notes: [시작 높이, 끝 높이, 시작(초), 길이(초)] (friends 데이터의 sound)
let melody = [];
export function playMelody(notes, delaySec = 0) {
  stopMelody();
  try {
    if (!ctx || !notes) return;
    const now = ctx.currentTime + 0.05 + delaySec;
    melody = notes.map(([from, to, at, len]) => tone(from, now + at, len, MAX_GAIN * 0.8, 'triangle', to));
  } catch { /* 소리 실패는 무시 */ }
}

export function stopMelody() {
  for (const osc of melody) { try { osc.stop(); } catch { /* 이미 끝남 */ } }
  melody = [];
}

// 음성 없을 때 "꼭" 대신 짧은 두 음
export function playVoiceSubstitute() {
  try {
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    tone(660, now, 0.07, MAX_GAIN * 0.7, 'triangle');
    tone(990, now + 0.08, 0.07, MAX_GAIN * 0.7, 'triangle');
  } catch { /* 무시 */ }
}

function koreanVoice() {
  try { return speechSynthesis.getVoices().find((v) => v.lang?.startsWith('ko')) ?? null; } catch { return null; }
}

// 한국어 음성으로 말하기. 못 하면 false
export function speak(text) {
  try {
    const voice = koreanVoice();
    if (!voice) return false;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 1.1;
    u.volume = 0.6;
    speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}

export function stopSpeaking() {
  try { speechSynthesis.cancel(); } catch { /* 무시 */ }
}
