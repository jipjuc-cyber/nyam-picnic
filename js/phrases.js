// 화면에 보이는 모든 문구 — 다른 파일에는 한국어 문구를 쓰지 않는다

export const P = {
  appTitle: '냠냠 소풍',
  pickTime: '오늘은 얼마나 소풍 갈까?',
  minutes: (m) => `${m}분`,
  start: '소풍 시작',
  parentTip: '익숙해지면 5분씩 줄여보세요',
  pickBuddy: '톱니를 3초 꾹 눌러 단짝을 골라주세요',   // 단짝이 없을 때만 (2026-12-24 승인)

  signHalf: '반쯤 왔어!',
  signFiveLeft: '곧 도착!',
  remaining: (m) => `${m}분`,
  pause: '잠깐 쉬기',
  resume: '다시 걷기',
  finish: '소풍 마치기',
  slow: '조금 천천히',
  slowNote: '천천히 가도 괜찮아',
  pausedNote: '잠깐 쉬어 가자',
  holdHint: '어른이 3초 꾹 눌러요',

  // 자동으로 흘러가는 한 숟가락 (2026-12-27 승인)
  scoop: '한 숟가락 떠볼까?',
  chew: '같이 꼭꼭!',
  side: '반찬도 골라볼까?',
  twinkle: '반짝!',
  gulp: '꿀꺽!',
  voiceKkok: '꼭',
  rhythmFriend: '리듬 친구!',
  // 단짝이 없을 때의 응원 (2026-12-24 승인본, 검토 기준 ⑦)
  cheers: [
    '꼭꼭, 똑똑, 재밌는 박자!',
    '똑똑똑, 좋은 소리!',
    '소풍길을 같이 걷고 있어!',
    '천천히 냠냠, 나는 좋아!',
    '같이 꼭꼭 하니까 재밌다!',
    '같이 꼭꼭 해볼까?',
    '소풍길이 즐거워!',
    '한 걸음 한 걸음, 소풍길!',
    '냠냠 친구 최고!',
    '오늘도 같이 소풍이야!',
  ],

  // 한 입 뒤 단짝의 말, 단계당 15개 (2026-12-24 승인본, 검토 기준 ⑦)
  biteLines: {
    baby: [
      '냠냠!',
      '꼭꼭!',
      '나도 냠!',
      '나도 꼭꼭!',
      '똑똑똑!',
      '통통!',
      '신나!',
      '재밌다!',
      '좋아!',
      '헤헤!',
      '소풍 좋아!',
      '하나, 둘!',
      '같이 꼭꼭!',
      '또 통통!',
      '같이 가!',
    ],
    child: [
      '나도 꼭꼭 하는 중이야',
      '나도 오물오물 해봤어!',
      '똑똑 소리 재밌다!',
      '나 박자 조금 알 것 같아!',
      '나는 천천히 냠냠이 좋아',
      '네 옆에서 걸으니까 좋아',
      '나 이만큼 컸어!',
      '다음 박자도 같이 해볼까?',
      '나 통통 뛰는 거 봤어?',
      '여기 소풍길 참 예쁘다',
      '천천히 걸어도 재밌어',
      '같이 냠냠, 나는 신나!',
      '나랑 같이 꼭꼭 하자!',
      '하나, 둘, 하나, 둘, 재밌어!',
      '나는 이 소풍이 좋아',
    ],
    adult: [
      '이제 박자가 귀에 쏙 들어와',
      '네 옆에서 꼭꼭 리듬을 배웠어',
      '천천히 걸으면 꽃도 보여',
      '같이 걷는 이 길이 좋아',
      '나는 오늘도 네 옆자리가 좋아',
      '박자에 맞춰 나도 오물오물',
      '우리 같이 꼭꼭 해볼까?',
      '천천히 가도 소풍길은 그대로야',
      '아기 때는 박자를 자주 놓쳤는데, 이제 잘 맞아',
      '바람이 살랑살랑, 소풍하기 좋다',
      '똑, 똑, 똑. 이 소리가 참 좋아',
      '나는 한 걸음씩 걷는 게 좋아',
      '오늘은 무슨 이야기를 하며 걸을까?',
      '다음 박자도 천천히 같이 하자',
      '같이 소풍해 줘서 고마워',
    ],
  },

  // 식사 끝의 단짝 단계별 대사 (2026-11-15 승인본, 검토 기준 ⑦ — 단짝의 말·초대만)
  stageLines: {
    baby: ['냠!', '꼭꼭?', '같이 냠냠!', '오물오물!'],
    child: ['나도 꼭꼭 해볼래!', '나도 따라 할래', '나는 천천히 씹는 게 좋아', '같이 소풍 오니까 신나!'],
    adult: ['오늘도 소풍길을 같이 걸었어!', '같이 와서 정말 좋았어', '다음 소풍에도 같이 꼭꼭 하자', '같이 천천히 걸어서 좋았어'],
  },
  testBuddyName: '시험 친구',   // 개발 모드(?buddy=test) 전용

  fact: (name, fact) => `${name}: ${fact}`,

  certTitle: '소풍 졸업 증서',
  certTo: (n) => `${n}에게`,
  certBody: '소풍길을 끝까지 함께 걸었어요',
  certLine: '우리 이제 진짜 단짝이야!',
  certFrom: (b) => `보낸 친구: ${b}`,
  certDate: (y, m, d) => `${y}년 ${m}월 ${d}일`,

  endGreeting: '오늘 소풍 즐거웠어! 같이 걸어줘서 고마워',
  endSlow: '천천히 마무리해도 괜찮아',
  home: '처음으로',

  // 소풍 마을·옷 입히기 (2026-12-27 승인, 물건 이름은 확인 대기)
  village: '소풍 마을',
  dressTitle: '옷 입혀보기',
  save: '저장하기',
  saved: '저장했어요!',
  notSaved: '지금은 저장이 안 돼요. 어른에게 보여주세요',
  villageGroups: { adult: '다 자란 친구', child: '쑥쑥 자라는 친구', baby: '아기 친구' },
  villageEmpty: { adult: '친구가 다 자라면 여기로 와요', child: '아기 친구가 자라면 여기로 와요', baby: '새 단짝과 소풍하면 여기로 와요' },
  villageSaved: '친구들 모습은 이 기기에 저장돼 있어요',

  // 내 모습 꾸미기 (2026-12-28 승인: 색만)
  closet: '내 모습 꾸미기',
  closetPick: '누구를 꾸며볼까?',
  closetReset: '처음 모습으로',
  lookSlots: { hair: '머리', dress: '원피스', shoes: '구두' },
  lookColors: {
    dream: '연보라와 하늘', rainbow: '무지개', brown: '갈색', black: '검정', blonde: '금발', pink: '분홍', mint: '민트',
    sky: '하늘', purple: '보라', yellow: '노랑', white: '하양', blue: '연파랑',
  },
  outfitItems: {
    ribbon: '리본', straw: '밀짚모자', crown: '왕관', beret: '베레모',
    scarf: '목도리', bowtie: '나비넥타이', bell: '방울', lei: '꽃목걸이',
    glasses: '안경', balloon: '풍선', wand: '별 지팡이', basket: '소풍 바구니',
  },

  // ── 부모 설정 (2026-12-24 승인본) ──
  parentOpen: '부모 설정 열기',
  parentTitle: '부모 설정',
  parentClose: '닫기',

  nicknameLabel: '별명',
  nicknameHint: '실명 대신 별명을 적어주세요 (10자까지)',
  kidLabel: '함께 걷는 아이',
  kidNames: { lilac: '긴 웨이브 머리', sunny: '뽀글뽀글 머리' },
  kidNone: '없음',
  buddyLabel: '단짝',
  buddyEmpty: '고를 수 있는 동물 친구를 준비하고 있어요',
  buddyKeep: '단짝을 바꿔도 지금까지 자란 기록은 그대로 있어요',
  rhythmLabel: '꼭꼭 리듬',
  bpmValue: (n) => `빠르기: 1분에 ${n}번`,
  beatsValue: (n) => `한 입에 ${n}번`,
  freqLabel: '리듬이 나오는 때',
  freqAlways: '항상',
  freqSometimes: '가끔 (3번에 1번쯤)',
  freqOff: '끄기',
  voiceLabel: '"꼭" 하고 소리 내어 세어주기 (둘째 모드)',
  starSoundLabel: '별이 켜질 때 "띵" 소리 내기',
  minutesLabel: '기본 시간',
  minutesNote: '시작 화면에서 고른 시간과 같아요',

  soundTest: '소리 테스트',
  soundHint: '소리가 안 들리면 무음 스위치와 볼륨을 확인해 주세요',
  soundUnavailable: '이 기기에서는 소리를 낼 수 없어요',

  backupLabel: '기록 백업',
  backupHint: '백업 파일에는 별명과 단짝 기록, 설정이 들어 있어요',
  exportButton: '기록 내보내기',
  importButton: '기록 불러오기',
  backupFileName: (ymd) => `nyam-백업-${ymd}.json`,
  exportDone: '백업 파일을 만들었어요. 다운로드 폴더에 있는지 확인해 주세요',
  exportFail: '백업 파일을 만들지 못했어요. 지금 기록은 그대로예요',
  importFile: (name) => `파일: ${name}`,
  importNickname: (n) => `파일 속 별명: ${n}`,
  importAsk: '이 파일의 기록으로 바꿀까요? 지금 이 기기의 기록은 사라져요',
  importAskAgain: '정말 바꿀까요? 바꾼 뒤에는 되돌릴 수 없어요',
  importDo: '3초 꾹 눌러 바꾸기',
  importDone: '기록을 불러왔어요',
  importDamaged: '읽을 수 없는 파일이에요. 지금 기록은 그대로예요',
  importVersion: '이 앱과 버전이 맞지 않는 파일이에요. 지금 기록은 그대로예요',
  importFail: '기기에 저장하지 못해서 불러오기를 멈췄어요. 지금 기록은 그대로예요',

  resetButton: '초기화',
  resetAsk: '별명, 단짝 기록, 설정이 모두 지워져요',
  resetAskAgain: '정말 지울까요? 지운 뒤에는 되돌릴 수 없어요',
  resetDo: '3초 꾹 눌러 지우기',
  resetDone: '처음 상태로 돌아갔어요',
  resetFail: '모두 지우지 못했어요. 다시 한번 해주세요',
  backupFirst: "걱정되면 먼저 '기록 내보내기'를 해주세요",
  next: '계속하기',
  cancel: '그만두기',

  saveFail: "기기에 저장하지 못한 내용이 있어요. '기록 내보내기'로 지금 기록을 백업해 주세요",
  recordUnreadable: "저장된 기록을 읽지 못했어요. 기록을 지키려고 설정 바꾸기와 내보내기를 멈췄어요. 백업 파일이 있으면 '기록 불러오기'를 해주세요",
  wakeLockNote: '이 기기에서는 식사 중에 화면이 꺼질 수 있어요. 기기 설정에서 자동 잠금 시간을 길게 해주세요',
  gradOffer: '첫 단짝이 다 자랐어요. 새 단짝과 소풍을 이어가도 좋고, 이제 타이머 없이 먹어봐도 좋아요',
  gradNext: '새 단짝 고르기',
  gradOk: '알겠어요',
};

// 최근에 나온 문구(최대 3개)를 빼고 고른다. 뺄 수 없을 만큼 짧은 목록이면 직전 1개만 뺀다 (spec §6-7)
export function pickFresh(list, recent, rand) {
  let pool = list.filter((x) => !recent.slice(-3).includes(x));
  if (pool.length === 0) pool = list.filter((x) => x !== recent.at(-1));
  if (pool.length === 0) pool = list;
  return pool[Math.floor(rand() * pool.length)];
}
