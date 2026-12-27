// 옷과 안내 그림이 같이 쓰는 조각 — 옷감 색·그림자·꽃·별 (SVG 글자만 만든다)

export const linear = (id, a, b) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

// 옷감 색
export const COMMON_DEFS = linear('lilac', '#d9c6f5', '#b79be6') + linear('denim', '#8fb8e6', '#6593cf')
  + linear('mint', '#a9e3d3', '#74c9b5') + linear('sun', '#ffe39a', '#f8c65c') + linear('pink', '#fcc8dd', '#f6a3c6');

export const shadow = (rx) => `<ellipse cx="100" cy="227" rx="${rx}" ry="7" fill="#5b4636" opacity=".13"/>`;

export const flower = (x, y, k, color, middle = '#ffd873') => `<g transform="translate(${x} ${y}) scale(${k})">`
  + [0, 72, 144, 216, 288].map((d) => `<ellipse cx="0" cy="-5.2" rx="4.3" ry="5.4" fill="${color}" transform="rotate(${d})"/>`).join('')
  + `<circle r="3.2" fill="${middle}"/></g>`;
export const star = (x, y, k, color) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -8 L2.4 -2.7 8 -2.2 3.8 1.6 5 7.2 0 4.3 -5 7.2 -3.8 1.6 -8 -2.2 -2.4 -2.7Z" fill="${color}" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
