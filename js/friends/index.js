// 동물 친구 목록 — ready(사용자 승인 여부)는 이 파일에만 둔다 (spec §9-3)

import { rabbit } from './rabbit.js';
import { dog } from './dog.js';
import { lion } from './lion.js';
import { giraffe } from './giraffe.js';
import { rhino } from './rhino.js';
import { cat } from './cat.js';
import { sheep } from './sheep.js';
import { rooster } from './rooster.js';
import { tiger } from './tiger.js';
import { butterfly } from './butterfly.js';
import { unicorn } from './unicorn.js';
import { koala } from './koala.js';
import { dolphin } from './dolphin.js';
import { panda } from './panda.js';
import { elephant } from './elephant.js';
import { pig } from './pig.js';
import { bear } from './bear.js';
import { octopus } from './octopus.js';
import { squid } from './squid.js';
import { shark } from './shark.js';
import { trex } from './trex.js';
import { tree } from './tree.js';

// 새 종은 ready: false로 추가하고, 사용자가 그림을 승인하면 true로 바꾼다
export const FRIENDS = [
  { id: 'rabbit', ready: true, data: rabbit },
  { id: 'dog', ready: true, data: dog },
  { id: 'lion', ready: true, data: lion },
  { id: 'giraffe', ready: true, data: giraffe },
  { id: 'rhino', ready: true, data: rhino },
  { id: 'cat', ready: true, data: cat },
  { id: 'sheep', ready: true, data: sheep },
  { id: 'rooster', ready: true, data: rooster },
  { id: 'tiger', ready: true, data: tiger },
  { id: 'butterfly', ready: true, data: butterfly },
  { id: 'unicorn', ready: true, data: unicorn },
  { id: 'koala', ready: true, data: koala },
  { id: 'dolphin', ready: true, data: dolphin },
  { id: 'panda', ready: true, data: panda },
  { id: 'elephant', ready: true, data: elephant },
  { id: 'pig', ready: true, data: pig },
  { id: 'bear', ready: true, data: bear },
  { id: 'octopus', ready: true, data: octopus },
  { id: 'squid', ready: true, data: squid },
  { id: 'shark', ready: true, data: shark },
  { id: 'trex', ready: true, data: trex },
  { id: 'tree', ready: true, data: tree },
];

// 선택 화면에 나올 종 id
export const readyFriends = (list = FRIENDS) => list.filter((f) => f.ready === true).map((f) => f.id);

// 그림·이름 데이터. 모르는 종은 null (승인을 되돌린 종도 키우던 기록이 있으면 그려야 하므로 ready는 보지 않는다)
export const getFriend = (id) => FRIENDS.find((f) => f.id === id)?.data ?? null;
