// 옷 입히기 물건 12개 — 자리(모자·목·소품)마다 하나씩 고른다 (이름은 phrases.js)

import * as D from './parts.js';

const ribbon = '<path d="M100 48 C76 24 54 34 58 52 C61 68 84 66 100 52 C116 66 139 68 142 52 C146 34 124 24 100 48Z" fill="url(#pink)"/><path d="M66 48 q14 -2 26 3 M134 48 q-14 -2 -26 3" stroke="#e58bb2" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="100" cy="50" r="9" fill="#f08fb9"/>';
const straw = '<path d="M66 58 C66 20 134 20 134 58Z" fill="#f8d98c"/><ellipse cx="100" cy="60" rx="58" ry="11" fill="#f3c763"/><path d="M66 50 Q100 60 134 50 L134 58 Q100 67 66 58Z" fill="url(#denim)"/><path d="M76 36 q24 -9 48 0 M71 44 q29 -8 58 0" stroke="#e2b04f" stroke-width="2" fill="none"/>';
const crown = '<path d="M66 62 L60 28 L80 44 L100 20 L120 44 L140 28 L134 62 Q100 70 66 62Z" fill="url(#sun)" stroke="#efb650" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="27" r="5" fill="#fbb4d3"/><circle cx="100" cy="19" r="5.5" fill="#a9e3d3"/><circle cx="140" cy="27" r="5" fill="#cdb4f2"/><circle cx="100" cy="53" r="5" fill="#fbb4d3"/><circle cx="82" cy="54" r="3.4" fill="#fffaf5"/><circle cx="118" cy="54" r="3.4" fill="#fffaf5"/>';
const beret = '<path d="M54 60 C48 34 90 22 122 30 C150 36 154 56 142 62 C116 54 82 54 54 60Z" fill="url(#lilac)"/><path d="M58 60 Q100 48 140 62 L139 68 Q100 56 60 67Z" fill="#9a7cd0"/><path d="M102 29 l2 -9" stroke="#9a7cd0" stroke-width="5" stroke-linecap="round"/>';

const scarf = '<path d="M66 126 C80 139 120 139 134 126 L137 142 C122 155 78 155 63 142Z" fill="url(#mint)"/><path d="M112 146 L128 142 L134 178 L117 181Z" fill="url(#mint)"/><path d="M118 180 v7 M124 179 v7 M130 178 v7" stroke="#4fa893" stroke-width="2.6" stroke-linecap="round"/><path d="M116 164 l16 -3" stroke="#fffaf5" stroke-width="4"/>';
const bowtie = '<path d="M100 145 C84 128 68 134 70 147 C71 160 86 160 100 149 C114 160 129 160 130 147 C132 134 116 128 100 145Z" fill="url(#denim)"/><circle cx="100" cy="147" r="6" fill="#fffaf5"/><circle cx="80" cy="146" r="2.6" fill="#fffaf5"/><circle cx="120" cy="146" r="2.6" fill="#fffaf5"/>';
const bell = '<path d="M66 128 C80 141 120 141 134 128 L135 136 C120 149 80 149 65 136Z" fill="url(#pink)"/><circle cx="100" cy="152" r="11" fill="url(#sun)" stroke="#efb650" stroke-width="1.6"/><path d="M90 151 h20 M100 156 v6" stroke="#c8903a" stroke-width="2.4" stroke-linecap="round"/>';
const lei = [[68, 134, '#fbb4d3'], [79, 144, '#ffe39a'], [92, 150, '#cdb4f2'], [108, 150, '#fbb4d3'], [121, 144, '#a9e3d3'], [132, 134, '#cdb4f2']]
  .map(([x, y, c]) => D.flower(x, y, 1.05, c, c === '#ffe39a' ? '#f3a95f' : '#ffd873')).join('');

// 안경은 종마다 다른 눈 자리에 맞춘다. 알이 비어 있어 눈을 가리지 않는다
const glasses = ({ svg: { eyes: [[x1, y1], [x2, y2]] } }) => `<g fill="none" stroke="#6593cf" stroke-width="3.4" stroke-linecap="round"><circle cx="${x1}" cy="${y1}" r="15.5"/><circle cx="${x2}" cy="${y2}" r="15.5"/><path d="M${x1 + 15} ${y1 - 2} Q100 ${y1 - 9} ${x2 - 15} ${y2 - 2} M${x1 - 15} ${y1 - 3} l-9 -4 M${x2 + 15} ${y2 - 3} l9 -4"/></g>`;
// 손에 드는 것: 인사할 때 흔들지 않는 쪽 손(화면 왼쪽, 65·178 근처)
const balloon = '<path d="M65 176 C52 160 26 150 22 122" fill="none" stroke="#b79be6" stroke-width="2"/><path d="M22 124 l-5 6 h10Z" fill="#f08fb9"/><ellipse cx="22" cy="100" rx="20" ry="24" fill="url(#pink)"/><ellipse cx="15" cy="90" rx="5" ry="7" fill="#fffaf5" opacity=".75"/>';
const wand = `<path d="M68 184 L36 142" stroke="#b79be6" stroke-width="5.5" stroke-linecap="round"/>${D.star(32, 136, 2.3, '#f8c65c')}`;
const basket = '<path d="M36 186 C36 158 78 158 78 186" fill="none" stroke="#c98a4d" stroke-width="5"/><path d="M30 184 H84 L78 212 Q57 217 36 212Z" fill="#e3aa55"/><path d="M33 194 H81 M35 204 H79" stroke="#c98a4d" stroke-width="2.4"/><path d="M34 182 Q57 172 80 182 L76 192 Q66 186 57 192 Q48 186 38 192Z" fill="#fde3ee"/>';

export const SLOTS = ['hat', 'neck', 'extra'];
const item = (id, slot, place, box, draw) => ({ id, slot, place, box, draw: typeof draw === 'function' ? draw : () => draw });
// place: 그림의 어디에 붙는지(head·neck·hand), box: 고르는 버튼에서 보일 범위
export const ITEMS = [
  item('ribbon', 'hat', 'head', '50 20 100 60', ribbon),
  item('straw', 'hat', 'head', '40 20 120 60', straw),
  item('crown', 'hat', 'head', '50 10 100 60', crown),
  item('beret', 'hat', 'head', '45 14 110 60', beret),
  item('scarf', 'neck', 'neck', '55 120 90 70', scarf),
  item('bowtie', 'neck', 'neck', '60 118 80 56', bowtie),
  item('bell', 'neck', 'neck', '58 118 84 50', bell),
  item('lei', 'neck', 'neck', '55 118 90 50', lei),
  item('glasses', 'extra', 'head', '45 62 110 66', glasses),
  item('balloon', 'extra', 'hand', '-10 70 90 115', balloon),
  item('wand', 'extra', 'hand', '5 110 75 85', wand),
  item('basket', 'extra', 'hand', '22 154 70 66', basket),
];

// 저장된 옷 { hat, neck, extra } → 자리별 그림. 모르는 물건은 조용히 뺀다
export function dressOf(friend, outfit) {
  const out = { head: '', neck: '', hand: '' };
  for (const it of ITEMS) if (outfit?.[it.slot] === it.id) out[it.place] += it.draw(friend);
  return out;
}

// 같은 것을 다시 누르면 벗는다
export function toggleItem(outfit, it) {
  const { [it.slot]: now, ...rest } = outfit ?? {};
  return now === it.id ? rest : { ...rest, [it.slot]: it.id };
}
