/**
 * Renders a 1080×1920 result card (Instagram Story size) on a canvas.
 * Everything is drawn by hand so the card looks identical on the web and in the APK.
 */
import type { FeedbackStatus } from '@/types';
import { DEVELOPER } from '@/utils/external';

export interface ShareCardData {
  /** Small line above the headline, e.g. "Daily mystery #21". */
  eyebrow: string;
  /** Big line, e.g. "Solved in 3/6". */
  headline: string;
  won: boolean;
  score: number;
  /** One line under the score, e.g. "3 guesses · 2 clues". */
  detail: string;
  /** Feedback grid rows (5 cells each). */
  rows?: FeedbackStatus[][];
  /** Simple result tiles for modes without a feedback grid. */
  tiles?: ('hit' | 'miss' | 'empty')[];
  /** Only shown when the player chose to include it (spoiler). */
  reveal?: string;
  cta: string;
}

const W = 1080;
const H = 1920;
const MINT = '#4be3a0';
const GOLD = '#f4c95d';
const RED = '#ff7a7a';
const INK = '#f2fbf6';
const MUTED = 'rgba(226, 244, 235, 0.62)';
const DISPLAY = '"Bricolage Grotesque Variable", "Geist Variable", system-ui, sans-serif';
const SANS = '"Geist Variable", system-ui, sans-serif';

const LOGO_SVG = `<svg width="216" height="216" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><defs>
<radialGradient id="bg" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#14402C"/><stop offset="1" stop-color="#06100D"/></radialGradient>
<linearGradient id="ring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FF5C8"/><stop offset="1" stop-color="#22B574"/></linearGradient>
<linearGradient id="handle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3BD08C"/><stop offset="1" stop-color="#1A9A61"/></linearGradient>
</defs><rect width="108" height="108" rx="24" fill="url(#bg)"/><path d="M54.000,66.000 L54.000,66.000 A4.0,4.0 0 0 1 58.000,70.000 L58.000,80.000 A4.0,4.0 0 0 1 54.000,84.000 L54.000,84.000 A4.0,4.0 0 0 1 50.000,80.000 L50.000,70.000 A4.0,4.0 0 0 1 54.000,66.000 Z" fill="url(#handle)"/><path d="M31.000,46.000 A23.0,23.0 0 1 1 77.000,46.000 A23.0,23.0 0 1 1 31.000,46.000 Z M37.000,46.000 A17.0,17.0 0 1 0 71.000,46.000 A17.0,17.0 0 1 0 37.000,46.000 Z" fill="url(#ring)" fill-rule="evenodd"/><path d="M69.400,45.906 L69.399,45.811 L69.397,45.717 L69.395,45.622 L69.393,45.528 L69.390,45.433 L69.386,45.339 L69.381,45.244 L69.378,45.173 L66.563,43.127 L60.442,45.116 L60.087,44.022 L57.762,51.178 L58.692,50.502 L62.475,55.708 L65.954,55.708 L65.964,55.696 L66.023,55.623 L66.082,55.549 L66.141,55.475 L66.198,55.400 L66.256,55.325 L66.313,55.249 L66.369,55.174 L66.425,55.098 L66.481,55.021 L66.536,54.945 L66.591,54.867 L66.645,54.790 L66.699,54.712 L66.752,54.634 L66.805,54.556 L66.857,54.477 L66.909,54.398 L66.960,54.319 L67.011,54.239 L67.061,54.159 L67.111,54.079 L67.160,53.998 L67.209,53.917 L67.257,53.836 L67.305,53.754 L67.353,53.673 L67.399,53.591 L67.446,53.508 L67.491,53.426 L67.537,53.343 L67.582,53.260 L67.626,53.176 L67.670,53.092 L67.713,53.008 L67.756,52.924 L67.798,52.839 L67.840,52.755 L67.881,52.670 L67.921,52.584 L67.962,52.499 L68.001,52.413 L68.040,52.327 L68.079,52.241 L68.117,52.154 L68.154,52.067 L68.191,51.981 L68.228,51.893 L68.264,51.806 L68.299,51.718 L68.334,51.630 L68.368,51.542 L68.402,51.454 L68.435,51.366 L68.468,51.277 L68.500,51.188 L68.531,51.099 L68.562,51.010 L68.593,50.920 L68.623,50.831 L68.652,50.741 L68.681,50.651 L68.709,50.561 L68.737,50.470 L68.764,50.380 L68.791,50.289 L68.817,50.198 L68.842,50.107 L68.867,50.016 L68.891,49.925 L68.915,49.833 L68.938,49.742 L68.961,49.650 L68.983,49.558 L69.005,49.466 L69.026,49.374 L69.046,49.282 L69.066,49.190 L69.085,49.097 L69.104,49.004 L69.122,48.912 L69.140,48.819 L69.157,48.726 L69.173,48.633 L69.189,48.540 L69.204,48.446 L69.219,48.353 L69.233,48.260 L69.247,48.166 L69.260,48.073 L69.272,47.979 L69.284,47.885 L69.295,47.791 L69.306,47.697 L69.316,47.603 L69.326,47.509 L69.335,47.415 L69.343,47.321 L69.351,47.227 L69.358,47.133 L69.365,47.039 L69.371,46.944 L69.377,46.850 L69.381,46.756 L69.386,46.661 L69.390,46.567 L69.393,46.472 L69.395,46.378 L69.397,46.283 L69.399,46.189 L69.400,46.094 L69.400,46.000 Z M66.909,37.602 L66.857,37.523 L66.805,37.444 L66.752,37.366 L66.699,37.288 L66.645,37.210 L66.591,37.133 L66.536,37.055 L66.481,36.979 L66.425,36.902 L66.369,36.826 L66.313,36.751 L66.256,36.675 L66.198,36.600 L66.141,36.525 L66.082,36.451 L66.023,36.377 L65.964,36.304 L65.904,36.230 L65.844,36.157 L65.784,36.085 L65.723,36.013 L65.661,35.941 L65.599,35.870 L65.537,35.799 L65.474,35.728 L65.411,35.658 L65.347,35.588 L65.283,35.519 L65.218,35.450 L65.153,35.381 L65.088,35.313 L65.022,35.245 L64.956,35.178 L64.889,35.111 L64.822,35.044 L64.755,34.978 L64.687,34.912 L64.619,34.847 L64.550,34.782 L64.481,34.717 L64.412,34.653 L64.342,34.589 L64.272,34.526 L64.201,34.463 L64.130,34.401 L64.059,34.339 L63.987,34.277 L63.915,34.216 L63.843,34.156 L63.770,34.096 L63.696,34.036 L63.623,33.977 L63.549,33.918 L63.475,33.859 L63.400,33.802 L63.325,33.744 L63.249,33.687 L63.174,33.631 L63.098,33.575 L63.021,33.519 L62.945,33.464 L62.867,33.409 L62.790,33.355 L62.712,33.301 L62.634,33.248 L62.556,33.195 L62.477,33.143 L62.398,33.091 L62.319,33.040 L62.239,32.989 L62.159,32.939 L62.079,32.889 L61.998,32.840 L61.917,32.791 L61.836,32.743 L61.754,32.695 L61.673,32.647 L61.591,32.601 L61.508,32.554 L61.426,32.509 L61.343,32.463 L61.260,32.418 L61.176,32.374 L61.092,32.330 L61.008,32.287 L60.924,32.244 L60.839,32.202 L60.755,32.160 L60.670,32.119 L60.584,32.079 L60.499,32.038 L60.413,31.999 L60.327,31.960 L60.241,31.921 L60.154,31.883 L60.067,31.846 L59.981,31.809 L59.893,31.772 L59.806,31.736 L59.718,31.701 L59.630,31.666 L59.542,31.632 L59.454,31.598 L59.366,31.565 L59.277,31.532 L59.188,31.500 L59.099,31.469 L59.010,31.438 L58.920,31.407 L58.831,31.377 L58.741,31.348 L58.651,31.319 L58.561,31.291 L58.470,31.263 L58.380,31.236 L58.289,31.209 L58.198,31.183 L58.107,31.158 L58.016,31.133 L57.965,31.119 L55.150,33.164 L55.150,39.600 L54.000,39.600 L60.087,44.022 L59.731,42.929 L65.852,40.940 L66.927,37.631 Z M49.984,31.133 L49.893,31.158 L49.802,31.183 L49.711,31.209 L49.620,31.236 L49.530,31.263 L49.439,31.291 L49.349,31.319 L49.259,31.348 L49.169,31.377 L49.080,31.407 L48.990,31.438 L48.901,31.469 L48.812,31.500 L48.723,31.532 L48.634,31.565 L48.546,31.598 L48.458,31.632 L48.370,31.666 L48.282,31.701 L48.194,31.736 L48.107,31.772 L48.019,31.809 L47.933,31.846 L47.846,31.883 L47.759,31.921 L47.673,31.960 L47.587,31.999 L47.501,32.038 L47.416,32.079 L47.330,32.119 L47.245,32.160 L47.161,32.202 L47.076,32.244 L46.992,32.287 L46.908,32.330 L46.824,32.374 L46.740,32.418 L46.657,32.463 L46.574,32.509 L46.492,32.554 L46.409,32.601 L46.327,32.647 L46.246,32.695 L46.164,32.743 L46.083,32.791 L46.002,32.840 L45.921,32.889 L45.841,32.939 L45.761,32.989 L45.681,33.040 L45.602,33.091 L45.523,33.143 L45.444,33.195 L45.366,33.248 L45.288,33.301 L45.210,33.355 L45.133,33.409 L45.055,33.464 L44.979,33.519 L44.902,33.575 L44.826,33.631 L44.751,33.687 L44.675,33.744 L44.600,33.802 L44.525,33.859 L44.451,33.918 L44.377,33.977 L44.304,34.036 L44.230,34.096 L44.157,34.156 L44.085,34.216 L44.013,34.277 L43.941,34.339 L43.870,34.401 L43.799,34.463 L43.728,34.526 L43.658,34.589 L43.588,34.653 L43.519,34.717 L43.450,34.782 L43.381,34.847 L43.313,34.912 L43.245,34.978 L43.178,35.044 L43.111,35.111 L43.044,35.178 L42.978,35.245 L42.912,35.313 L42.847,35.381 L42.782,35.450 L42.717,35.519 L42.653,35.588 L42.589,35.658 L42.526,35.728 L42.463,35.799 L42.401,35.870 L42.339,35.941 L42.277,36.013 L42.216,36.085 L42.156,36.157 L42.096,36.230 L42.036,36.304 L41.977,36.377 L41.918,36.451 L41.859,36.525 L41.802,36.600 L41.744,36.675 L41.687,36.751 L41.631,36.826 L41.575,36.902 L41.519,36.979 L41.464,37.055 L41.409,37.133 L41.355,37.210 L41.301,37.288 L41.248,37.366 L41.195,37.444 L41.143,37.523 L41.091,37.602 L41.073,37.631 L42.148,40.940 L48.269,42.929 L47.913,44.022 L54.000,39.600 L52.850,39.600 L52.850,33.164 L50.035,31.119 Z M38.619,45.244 L38.614,45.339 L38.610,45.433 L38.607,45.528 L38.605,45.622 L38.603,45.717 L38.601,45.811 L38.600,45.906 L38.600,46.000 L38.600,46.094 L38.601,46.189 L38.603,46.283 L38.605,46.378 L38.607,46.472 L38.610,46.567 L38.614,46.661 L38.619,46.756 L38.623,46.850 L38.629,46.944 L38.635,47.039 L38.642,47.133 L38.649,47.227 L38.657,47.321 L38.665,47.415 L38.674,47.509 L38.684,47.603 L38.694,47.697 L38.705,47.791 L38.716,47.885 L38.728,47.979 L38.740,48.073 L38.753,48.166 L38.767,48.260 L38.781,48.353 L38.796,48.446 L38.811,48.540 L38.827,48.633 L38.843,48.726 L38.860,48.819 L38.878,48.912 L38.896,49.004 L38.915,49.097 L38.934,49.190 L38.954,49.282 L38.974,49.374 L38.995,49.466 L39.017,49.558 L39.039,49.650 L39.062,49.742 L39.085,49.833 L39.109,49.925 L39.133,50.016 L39.158,50.107 L39.183,50.198 L39.209,50.289 L39.236,50.380 L39.263,50.470 L39.291,50.561 L39.319,50.651 L39.348,50.741 L39.377,50.831 L39.407,50.920 L39.438,51.010 L39.469,51.099 L39.500,51.188 L39.532,51.277 L39.565,51.366 L39.598,51.454 L39.632,51.542 L39.666,51.630 L39.701,51.718 L39.736,51.806 L39.772,51.893 L39.809,51.981 L39.846,52.067 L39.883,52.154 L39.921,52.241 L39.960,52.327 L39.999,52.413 L40.038,52.499 L40.079,52.584 L40.119,52.670 L40.160,52.755 L40.202,52.839 L40.244,52.924 L40.287,53.008 L40.330,53.092 L40.374,53.176 L40.418,53.260 L40.463,53.343 L40.509,53.426 L40.554,53.508 L40.601,53.591 L40.647,53.673 L40.695,53.754 L40.743,53.836 L40.791,53.917 L40.840,53.998 L40.889,54.079 L40.939,54.159 L40.989,54.239 L41.040,54.319 L41.091,54.398 L41.143,54.477 L41.195,54.556 L41.248,54.634 L41.301,54.712 L41.355,54.790 L41.409,54.867 L41.464,54.945 L41.519,55.021 L41.575,55.098 L41.631,55.174 L41.687,55.249 L41.744,55.325 L41.802,55.400 L41.859,55.475 L41.918,55.549 L41.977,55.623 L42.036,55.696 L42.046,55.708 L45.525,55.708 L49.308,50.502 L50.238,51.178 L47.913,44.022 L47.558,45.116 L41.437,43.127 L38.622,45.173 Z M48.546,60.402 L48.634,60.435 L48.723,60.468 L48.812,60.500 L48.901,60.531 L48.990,60.562 L49.080,60.593 L49.169,60.623 L49.259,60.652 L49.349,60.681 L49.439,60.709 L49.530,60.737 L49.620,60.764 L49.711,60.791 L49.802,60.817 L49.893,60.842 L49.984,60.867 L50.075,60.891 L50.167,60.915 L50.258,60.938 L50.350,60.961 L50.442,60.983 L50.534,61.005 L50.626,61.026 L50.718,61.046 L50.810,61.066 L50.903,61.085 L50.996,61.104 L51.088,61.122 L51.181,61.140 L51.274,61.157 L51.367,61.173 L51.460,61.189 L51.554,61.204 L51.647,61.219 L51.740,61.233 L51.834,61.247 L51.927,61.260 L52.021,61.272 L52.115,61.284 L52.209,61.295 L52.303,61.306 L52.397,61.316 L52.491,61.326 L52.585,61.335 L52.679,61.343 L52.773,61.351 L52.867,61.358 L52.961,61.365 L53.056,61.371 L53.150,61.377 L53.244,61.381 L53.339,61.386 L53.433,61.390 L53.528,61.393 L53.622,61.395 L53.717,61.397 L53.811,61.399 L53.906,61.400 L54.000,61.400 L54.094,61.400 L54.189,61.399 L54.283,61.397 L54.378,61.395 L54.472,61.393 L54.567,61.390 L54.661,61.386 L54.756,61.381 L54.850,61.377 L54.944,61.371 L55.039,61.365 L55.133,61.358 L55.227,61.351 L55.321,61.343 L55.415,61.335 L55.509,61.326 L55.603,61.316 L55.697,61.306 L55.791,61.295 L55.885,61.284 L55.979,61.272 L56.073,61.260 L56.166,61.247 L56.260,61.233 L56.353,61.219 L56.446,61.204 L56.540,61.189 L56.633,61.173 L56.726,61.157 L56.819,61.140 L56.912,61.122 L57.004,61.104 L57.097,61.085 L57.190,61.066 L57.282,61.046 L57.374,61.026 L57.466,61.005 L57.558,60.983 L57.650,60.961 L57.742,60.938 L57.833,60.915 L57.925,60.891 L58.016,60.867 L58.107,60.842 L58.198,60.817 L58.289,60.791 L58.380,60.764 L58.470,60.737 L58.561,60.709 L58.651,60.681 L58.741,60.652 L58.831,60.623 L58.920,60.593 L59.010,60.562 L59.099,60.531 L59.188,60.500 L59.277,60.468 L59.366,60.435 L59.454,60.402 L59.539,60.369 L60.614,57.060 L56.831,51.854 L57.762,51.178 L50.238,51.178 L51.169,51.854 L47.386,57.060 L48.461,60.369 Z" fill="#F2FBF6" fill-rule="evenodd"/></svg>`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Shrinks the font until the text fits the width. */
function fitText(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, family: string, maxW: number): number {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxW && s > 20) {
    s -= 4;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  return s;
}

async function ensureFonts() {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load(`800 120px "Bricolage Grotesque Variable"`),
      document.fonts.load(`600 40px "Geist Variable"`),
    ]);
  } catch {
    /* system font fallback is fine */
  }
}

function drawBackground(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0d2a1d');
  g.addColorStop(0.45, '#08170f');
  g.addColorStop(1, '#050c0a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Mowing stripes, fading out towards the top.
  for (let i = 0; i < 16; i++) {
    if (i % 2) continue;
    const y = 760 + i * 80;
    ctx.fillStyle = `rgba(120, 255, 190, ${0.018 + (i / 16) * 0.02})`;
    ctx.fillRect(0, y, W, 80);
  }

  // Floodlight from the top left.
  const f = ctx.createRadialGradient(160, -60, 20, 160, -60, 1100);
  f.addColorStop(0, 'rgba(160, 255, 210, 0.30)');
  f.addColorStop(0.4, 'rgba(75, 227, 160, 0.08)');
  f.addColorStop(1, 'rgba(75, 227, 160, 0)');
  ctx.fillStyle = f;
  ctx.fillRect(0, 0, W, H);

  // Centre circle peeking in at the bottom.
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(W / 2, H + 60, 300, Math.PI, 2 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, H - 240);
  ctx.lineTo(W, H - 240);
  ctx.stroke();
}

function glassPanel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 56);
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = 'rgba(255,255,255,0.065)';
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundRect(ctx, x, y, w, h, 56);
  const edge = ctx.createLinearGradient(x, y, x, y + h);
  edge.addColorStop(0, 'rgba(255,255,255,0.28)');
  edge.addColorStop(1, 'rgba(255,255,255,0.05)');
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

const CELL_COLOR: Record<FeedbackStatus, string> = { correct: MINT, partial: GOLD, wrong: 'rgba(255,255,255,0.14)' };

export async function renderShareCard(data: ShareCardData): Promise<Blob> {
  await ensureFonts();
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.textBaseline = 'alphabetic';

  drawBackground(ctx);

  // Brand
  try {
    const logo = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(LOGO_SVG)}`);
    ctx.drawImage(logo, 96, 150, 124, 124);
  } catch {
    /* card still works without the mark */
  }
  ctx.fillStyle = INK;
  ctx.font = `700 54px ${DISPLAY}`;
  ctx.fillText('Football Detective', 248, 228);

  // Eyebrow + headline
  ctx.fillStyle = MINT;
  ctx.font = `600 44px ${SANS}`;
  ctx.fillText(data.eyebrow, 96, 440);
  ctx.fillStyle = INK;
  const hs = fitText(ctx, data.headline, 800, 118, DISPLAY, W - 192);
  ctx.font = `800 ${hs}px ${DISPLAY}`;
  ctx.fillText(data.headline, 92, 440 + hs + 10);

  // Score panel
  const py = 660;
  const ph = 420;
  glassPanel(ctx, 72, py, W - 144, ph);
  const scoreText = data.score.toLocaleString('en-US');
  ctx.font = `800 220px ${DISPLAY}`;
  const sw = ctx.measureText(scoreText).width;
  ctx.font = `700 72px ${DISPLAY}`;
  const uw = ctx.measureText('XP').width;
  const startX = (W - (sw + 24 + uw)) / 2;
  ctx.fillStyle = data.won ? INK : 'rgba(242,251,246,0.75)';
  ctx.font = `800 220px ${DISPLAY}`;
  ctx.fillText(scoreText, startX, py + 250);
  ctx.fillStyle = MINT;
  ctx.font = `700 72px ${DISPLAY}`;
  ctx.fillText('XP', startX + sw + 24, py + 250);
  ctx.fillStyle = MUTED;
  ctx.font = `500 40px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(data.detail, W / 2, py + 340);
  ctx.textAlign = 'left';

  // Grid
  let gy = py + ph + 90;
  if (data.rows && data.rows.length) {
    const cell = 104;
    const gap = 18;
    const rowW = 5 * cell + 4 * gap;
    const rows = data.rows.slice(0, 6);
    const scale = rows.length > 5 ? 0.86 : 1;
    const c = cell * scale;
    const g = gap * scale;
    const rw = rowW * scale;
    rows.forEach((row, r) => {
      row.slice(0, 5).forEach((st, i) => {
        const x = (W - rw) / 2 + i * (c + g);
        const y = gy + r * (c + g);
        roundRect(ctx, x, y, c, c, 26 * scale);
        ctx.fillStyle = CELL_COLOR[st];
        ctx.fill();
        if (st !== 'wrong') {
          roundRect(ctx, x, y, c, c * 0.45, 26 * scale);
          ctx.fillStyle = 'rgba(255,255,255,0.18)';
          ctx.fill();
        }
      });
    });
    gy += rows.length * (c + g);
  } else if (data.tiles && data.tiles.length) {
    // Fit every tile in the space between the score panel and the footer: shrink the tiles until
    // they fit, and if even the smallest size can't hold them all, keep the most recent ones.
    const space = H - 330 - 58 - 50 - gy - (data.reveal ? 170 : 0);
    let tiles = data.tiles;
    let size = 112;
    let gap = 20;
    let per = Math.min(tiles.length, 8);
    for (;;) {
      gap = Math.round(size * 0.2);
      per = Math.min(tiles.length, Math.floor((W - 160 + gap) / (size + gap)), size >= 84 ? 8 : 10);
      const need = Math.ceil(tiles.length / per) * (size + gap) - gap;
      if (need <= space) break;
      if (size > 60) size -= 4;
      else {
        const maxLines = Math.max(1, Math.floor((space + gap) / (size + gap)));
        tiles = tiles.slice(-maxLines * per);
        break;
      }
    }
    const n = tiles.length;
    const lines = Math.ceil(n / per);
    for (let l = 0; l < lines; l++) {
      const slice = tiles.slice(l * per, l * per + per);
      const rw = slice.length * size + (slice.length - 1) * gap;
      slice.forEach((t, i) => {
        const x = (W - rw) / 2 + i * (size + gap);
        const y = gy + l * (size + gap);
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fillStyle = t === 'hit' ? MINT : t === 'miss' ? RED : 'rgba(255,255,255,0.12)';
        ctx.fill();
        if (t !== 'empty') {
          ctx.strokeStyle = 'rgba(6,16,13,0.85)';
          ctx.lineWidth = Math.max(6, size * 0.08);
          ctx.lineCap = 'round';
          ctx.beginPath();
          const cx = x + size / 2;
          const cy = y + size / 2;
          const k = size * 0.18;
          if (t === 'hit') {
            ctx.moveTo(cx - k * 1.1, cy + 2);
            ctx.lineTo(cx - k * 0.2, cy + k * 0.95);
            ctx.lineTo(cx + k * 1.2, cy - k * 0.9);
          } else {
            ctx.moveTo(cx - k, cy - k);
            ctx.lineTo(cx + k, cy + k);
            ctx.moveTo(cx + k, cy - k);
            ctx.lineTo(cx - k, cy + k);
          }
          ctx.stroke();
        }
      });
    }
    gy += lines * (size + gap);
  }

  if (data.reveal) {
    ctx.fillStyle = MUTED;
    ctx.font = `500 38px ${SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('The player was', W / 2, gy + 70);
    ctx.fillStyle = INK;
    const rs = fitText(ctx, data.reveal, 700, 60, DISPLAY, W - 192);
    ctx.font = `700 ${rs}px ${DISPLAY}`;
    ctx.fillText(data.reveal, W / 2, gy + 70 + rs + 12);
    ctx.textAlign = 'left';
  }

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = `700 58px ${DISPLAY}`;
  ctx.fillText(data.cta, W / 2, H - 330);
  ctx.fillStyle = MUTED;
  ctx.font = `500 36px ${SANS}`;
  ctx.fillText('Play free at football-detective.netlify.app', W / 2, H - 170);
  ctx.fillStyle = 'rgba(226, 244, 235, 0.42)';
  ctx.font = `500 32px ${SANS}`;
  ctx.fillText(`by @${DEVELOPER.handle}`, W / 2, H - 120);
  ctx.textAlign = 'left';

  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create image'))), 'image/png');
  });
}

// ─── Player card ────────────────────────────────────────────────────

export interface PlayerCardData {
  rank: string;
  /** 0–1 towards the next rank, and its name (none at the top rank). */
  progress: number;
  nextRank?: string;
  xp: number;
  stats: { value: string; label: string }[];
  favouriteMode?: string;
  trophies: number;
  trophiesTotal: number;
}

/** "My ball knowledge" card: rank, XP and a few numbers, sized for Instagram Stories. */
export async function renderPlayerCard(data: PlayerCardData): Promise<Blob> {
  await ensureFonts();
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.textBaseline = 'alphabetic';
  drawBackground(ctx);

  try {
    const logo = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(LOGO_SVG)}`);
    ctx.drawImage(logo, 96, 150, 124, 124);
  } catch {
    /* fine without the mark */
  }
  ctx.fillStyle = INK;
  ctx.font = `700 54px ${DISPLAY}`;
  ctx.fillText('Football Detective', 248, 228);

  // Rank
  ctx.fillStyle = MINT;
  ctx.font = `600 44px ${SANS}`;
  ctx.fillText('My ball knowledge', 96, 440);
  ctx.fillStyle = INK;
  const rs = fitText(ctx, data.rank, 800, 124, DISPLAY, W - 192);
  ctx.font = `800 ${rs}px ${DISPLAY}`;
  ctx.fillText(data.rank, 92, 440 + rs + 10);

  // XP panel with progress to the next rank
  const py = 640;
  const ph = 360;
  glassPanel(ctx, 72, py, W - 144, ph);
  const xpText = data.xp.toLocaleString('en-US');
  ctx.font = `800 190px ${DISPLAY}`;
  const xw = ctx.measureText(xpText).width;
  ctx.font = `700 64px ${DISPLAY}`;
  const uw = ctx.measureText('XP').width;
  const sx = (W - (xw + 22 + uw)) / 2;
  ctx.fillStyle = INK;
  ctx.font = `800 190px ${DISPLAY}`;
  ctx.fillText(xpText, sx, py + 215);
  ctx.fillStyle = MINT;
  ctx.font = `700 64px ${DISPLAY}`;
  ctx.fillText('XP', sx + xw + 22, py + 215);
  const bx = 150;
  const bw = W - 300;
  const by = py + 262;
  roundRect(ctx, bx, by, bw, 18, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  if (data.progress > 0) {
    roundRect(ctx, bx, by, Math.max(18, bw * Math.min(1, data.progress)), 18, 9);
    ctx.fillStyle = MINT;
    ctx.fill();
  }
  ctx.fillStyle = MUTED;
  ctx.font = `500 36px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(data.nextRank ? `Next: ${data.nextRank}` : 'Top rank reached', W / 2, by + 72);
  ctx.textAlign = 'left';

  // Stat tiles, two by two
  const tiles = data.stats.slice(0, 4);
  const gx = 72;
  const gw = (W - 144 - 28) / 2;
  const gh = 168;
  let gy = py + ph + 40;
  tiles.forEach((s, i) => {
    const x = gx + (i % 2) * (gw + 28);
    const y = gy + Math.floor(i / 2) * (gh + 24);
    roundRect(ctx, x, y, gw, gh, 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.fillStyle = INK;
    const vs = fitText(ctx, s.value, 800, 88, DISPLAY, gw - 80);
    ctx.font = `800 ${vs}px ${DISPLAY}`;
    ctx.fillText(s.value, x + 40, y + 96);
    ctx.fillStyle = MUTED;
    ctx.font = `500 34px ${SANS}`;
    ctx.fillText(s.label, x + 40, y + 140);
  });
  gy += 2 * (gh + 24);

  ctx.textAlign = 'center';
  ctx.fillStyle = MUTED;
  ctx.font = `500 38px ${SANS}`;
  const extra = [`🏆 ${data.trophies} of ${data.trophiesTotal} trophies`, data.favouriteMode ? `Favourite: ${data.favouriteMode}` : ''].filter(Boolean).join('   ·   ');
  ctx.fillText(extra, W / 2, gy + 44);

  // Footer
  ctx.fillStyle = INK;
  ctx.font = `700 58px ${DISPLAY}`;
  ctx.fillText('What’s your ball knowledge?', W / 2, H - 330);
  ctx.fillStyle = MUTED;
  ctx.font = `500 36px ${SANS}`;
  ctx.fillText('Play free at football-detective.netlify.app', W / 2, H - 170);
  ctx.fillStyle = 'rgba(226, 244, 235, 0.42)';
  ctx.font = `500 32px ${SANS}`;
  ctx.fillText(`by @${DEVELOPER.handle}`, W / 2, H - 120);
  ctx.textAlign = 'left';

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('No image'))), 'image/png'));
}
