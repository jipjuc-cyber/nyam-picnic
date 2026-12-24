// 여러 동물이 같이 쓰는 그림 조각 — 눈·볼·입·몸 틀·신발·꽃·별 (SVG 글자만 만든다)

export const at = (x, y, s, inner) =>
  `<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${inner}</g>`;
export const mirror = (d) => `<g transform="translate(200 0) scale(-1 1)">${d}</g>`;

export const radial = (id, [a, b, c]) =>
  `<radialGradient id="${id}" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
export const linear = (id, a, b) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

// 모든 동물이 쓰는 색 (눈·볼·옷감)
export const COMMON_DEFS = linear('eye', '#3a2a22', '#7a5642')
  + '<radialGradient id="blush"><stop offset="0" stop-color="#f79cc0" stop-opacity=".85"/><stop offset="1" stop-color="#f79cc0" stop-opacity="0"/></radialGradient>'
  + linear('lilac', '#d9c6f5', '#b79be6') + linear('denim', '#8fb8e6', '#6593cf')
  + linear('mint', '#a9e3d3', '#74c9b5') + linear('lens', '#8f78c9', '#e7a9d6')
  + linear('sun', '#ffe39a', '#f8c65c') + linear('pink', '#fcc8dd', '#f6a3c6');

export const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7.4" ry="9" fill="url(#eye)"/>`
  + `<circle cx="${x + 2.6}" cy="${y - 3.6}" r="2.9" fill="#fff"/><circle cx="${x - 2.6}" cy="${y + 3.6}" r="1.5" fill="#fff" opacity=".85"/>`;
export const blush = (y) => `<ellipse cx="68" cy="${y}" rx="10" ry="7" fill="url(#blush)"/><ellipse cx="132" cy="${y}" rx="10" ry="7" fill="url(#blush)"/>`;
export const mouth = (y, color) => `<path d="M91 ${y} q4.5 6 9 0 q4.5 6 9 0" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`;

export const shadow = (rx) => `<ellipse cx="100" cy="227" rx="${rx}" ry="7" fill="#5b4636" opacity=".13"/>`;

// ── 두 발 몸 ──
export const HEAD_PATH = 'M100 50 C130 50 149 70 149 96 C149 122 128 135 100 135 C72 135 51 122 51 96 C51 70 70 50 100 50Z';
export const BODY_PATH = 'M100 122 C126 122 140 160 138 190 C136 212 120 220 100 220 C80 220 64 212 62 190 C60 160 74 122 100 122Z';
export const shape = (path, fill) => `<path d="${path}" fill="url(#${fill})"/>`;
export const belly = (color) => `<ellipse cx="100" cy="184" rx="23" ry="28" fill="${color}" opacity=".85"/>`;
export const feet = (fill, line) => [78, 122].map((x) => `<ellipse cx="${x}" cy="217" rx="19" ry="10.5" fill="url(#${fill})"/>`).join('')
  + `<path d="M74 217v5M82 217v5M118 217v5M126 217v5" stroke="${line}" stroke-width="2" stroke-linecap="round"/>`;
// 왼팔 하나. 오른팔은 stage.js가 뒤집어 쓴다. tip은 손끝 색(없으면 생략)
export const arm = (fill, line, tip = '') => `<path d="M80 144 C66 146 57 169 65 179 C73 186 84 171 87 152 C88 146 85 143 80 144Z" fill="url(#${fill})"/>`
  + (tip && `<path d="M60.5 169 C60 174 61.5 177 65 179.5 C71 184 77.5 177 81.5 169 C75 164 66 164 60.5 169Z" fill="${tip}"/>`)
  + `<path d="M68 154 C60 165 59 174 65 179 C73 185 83 171 86.5 154" fill="none" stroke="${line}" stroke-width="1.6" stroke-linecap="round"/>`;

// ── 네 발 몸 (오른쪽 = 소풍길 방향으로 걷는다) ──
function quadLeg(x, turn, fill, paw) {
  const foot = `L${x + 9} 210 Q${x + 11} 212 ${x + 12} 217 Q${x + 13} 225 ${x + 1} 225 Q${x - 9} 225 ${x - 9} 216Z`;
  return `<g transform="rotate(${turn} ${x} 196)"><path d="M${x - 12} 190 C${x - 13} 172 ${x + 13} 172 ${x + 12} 190 ${foot}" fill="url(#${fill})"/>`
    + (paw ? `<path d="M${x - 9} 212 L${x + 9} 210 Q${x + 11} 212 ${x + 12} 217 Q${x + 13} 225 ${x + 1} 225 Q${x - 9} 225 ${x - 9} 216Z" fill="${paw}"/>` : '') + '</g>';
}
export function quadBody({ near, far, paw = '', tail = '', mark = '' }) {
  return `<g class="g-tail">${tail}</g>` + quadLeg(64, -9, far, paw) + quadLeg(118, -9, far, paw)
    + `<path d="M34 178 C34 156 58 150 88 152 C120 150 150 156 150 180 C150 204 126 208 92 208 C56 208 34 202 34 178Z" fill="url(#${near})"/>`
    + mark + quadLeg(48, 9, near, paw) + quadLeg(134, 9, near, paw);
}

// ── 꾸밈 ──
export const flower = (x, y, k, color, middle = '#ffd873') => `<g transform="translate(${x} ${y}) scale(${k})">`
  + [0, 72, 144, 216, 288].map((d) => `<ellipse cx="0" cy="-5.2" rx="4.3" ry="5.4" fill="${color}" transform="rotate(${d})"/>`).join('')
  + `<circle r="3.2" fill="${middle}"/></g>`;
export const star = (x, y, k, color) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -8 L2.4 -2.7 8 -2.2 3.8 1.6 5 7.2 0 4.3 -5 7.2 -3.8 1.6 -8 -2.2 -2.4 -2.7Z" fill="${color}" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
export const sunglasses = (frame) => `<g transform="translate(0 -7) rotate(-3 100 66)" fill="none" stroke="${frame}" stroke-width="4" stroke-linecap="round">`
  + '<path d="M56 68 L66 64 M144 68 L134 64"/><rect x="65" y="54" width="31" height="22" rx="10.5" fill="url(#lens)"/><rect x="104" y="54" width="31" height="22" rx="10.5" fill="url(#lens)"/><path d="M96 63 q4 -4 8 0"/>'
  + '<path d="M72 66 l7 -7 M111 66 l7 -7" stroke="#fff" stroke-width="3" opacity=".75"/></g>';
export const bandana = (fill, dots) => `<path d="M66 128 C80 140 120 140 134 128 L136 138 C126 147 114 149 108 150 L100 166 L92 150 C84 149 74 147 64 138Z" fill="url(#${fill})"/>`
  + [[80, 142], [100, 151], [119, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="${dots}"/>`).join('');

// 다 큰 단계의 다리 + 양말 + 신발. detail(x)는 신발 위 무늬
export const shoes = (fur, sock, shoe, detail) => [82, 118].map((x) => `<path d="M${x - 9} 186 L${x - 8} 218 L${x + 8} 218 L${x + 9} 186Z" fill="url(#${fur})"/>`
  + `<path d="M${x - 8.6} 203 L${x - 8} 219 L${x + 8} 219 L${x + 8.6} 203 Q${x} 206 ${x - 8.6} 203Z" fill="${sock}"/>`
  + `<path d="M${x - 15} 220 Q${x - 15} 211 ${x - 4} 212 L${x + 4} 212 Q${x + 15} 211 ${x + 15} 220 Q${x + 15} 226 ${x + 8} 226 L${x - 8} 226 Q${x - 15} 226 ${x - 15} 220Z" fill="url(#${shoe})"/>${detail(x)}`).join('');
export const strap = (color) => (x) => `<path d="M${x} 213 m-8 0 q8 5 16 0" stroke="${color}" stroke-width="2.4" fill="none"/>`;
export const laces = (color) => (x) => `<path d="M${x - 5} 214 h10 M${x - 5} 218.5 h10" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/><path d="M${x - 13} 224.5 h26" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;

// 옷 조각: 반팔 소매(왼쪽), 치마, 티셔츠, 바지
export const sleeve = (fill, trim) => `<path d="M66 146 C72 136 88 138 90 148 C91 158 84 163 76 162 C67 161 62 154 66 146Z" fill="${fill}"/><path d="M64.5 157 q9 8 22 3" stroke="${trim}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
export const tee = (fill) => `<path d="M80 132 C86 118 114 118 120 132 C128 146 131 162 130 184 L70 184 C69 162 72 146 80 132Z" fill="${fill}"/>`;
export const skirt = (fill) => `<path d="M71 163 Q100 168 129 163 L130 178 C136 184 142 196 148 207 C134 216 66 216 52 207 C58 196 64 184 70 178Z" fill="${fill}"/>`;
export const collar = (fill, line, button) => `<path d="M86 134 C78 138 76 146 82 149 C90 150 97 146 100 140 C103 146 110 150 118 149 C124 146 122 138 114 134Z" fill="${fill}" stroke="${line}" stroke-width="1.2"/><circle cx="100" cy="143" r="3.4" fill="${button}"/>`;
