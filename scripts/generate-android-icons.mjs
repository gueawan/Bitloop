import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const RES_DIR = path.resolve(process.cwd(), 'android/app/src/main/res');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePngRgba(width, height, rgba) {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay || 1)));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  return Math.hypot(dx, dy);
}

function sampleCubic(p0, p1, p2, p3, steps = 16) {
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0[0] +
      3 * mt * mt * t * p1[0] +
      3 * mt * t * t * p2[0] +
      t * t * t * p3[0];
    const y =
      mt * mt * mt * p0[1] +
      3 * mt * mt * t * p1[1] +
      3 * mt * t * t * p2[1] +
      t * t * t * p3[1];
    pts.push([x, y]);
  }
  return pts;
}

function sdPolyline(px, py, pts) {
  let d = Infinity;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const cur = sdSegment(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (cur < d) d = cur;
  }
  return d;
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

// Precompute Bitloop { >_ } curves in 108x108 adaptive-icon coordinate space
const LEFT_BRACE = [
  ...sampleCubic([37, 35], [30.5, 35], [30.5, 41.5], [30.5, 48]),
  ...sampleCubic([30.5, 48], [30.5, 52], [26, 53.5], [26, 53.5]).slice(1),
  ...sampleCubic([26, 53.5], [26, 53.5], [30.5, 55], [30.5, 59]).slice(1),
  ...sampleCubic([30.5, 59], [30.5, 65.5], [30.5, 72], [37, 72]).slice(1),
];

const RIGHT_BRACE = [
  ...sampleCubic([71, 35], [77.5, 35], [77.5, 41.5], [77.5, 48]),
  ...sampleCubic([77.5, 48], [77.5, 52], [82, 53.5], [82, 53.5]).slice(1),
  ...sampleCubic([82, 53.5], [82, 53.5], [77.5, 55], [77.5, 59]).slice(1),
  ...sampleCubic([77.5, 59], [77.5, 65.5], [77.5, 72], [71, 72]).slice(1),
];

const CHEVRON = [
  [42.5, 45.5],
  [51, 53.5],
  [42.5, 61.5],
];

const CURSOR = [
  [55, 61.5],
  [65.5, 61.5],
];

function blendOver(dst, r, g, b, a) {
  const inv = 1 - a;
  dst[0] = r * a + dst[0] * inv;
  dst[1] = g * a + dst[1] * inv;
  dst[2] = b * a + dst[2] * inv;
  dst[3] = a + dst[3] * inv;
}

function renderIcon(size, mode) {
  const rgba = Buffer.alloc(size * size * 4);
  const strokeHalf = 3.1;
  const aa = 108 / size * 0.75;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      // Map pixel into 108x108 space; for legacy square/round zoom in slightly (78x78 centered)
      const u = (x + 0.5) / size;
      const v = (y + 0.5) / size;
      const px = mode === 'foreground' ? u * 108 : 15 + u * 78;
      const py = mode === 'foreground' ? v * 108 : 15 + v * 78;

      const out = [0, 0, 0, 0];

      if (mode === 'square' || mode === 'round') {
        const bgDist =
          mode === 'round'
            ? Math.hypot(u - 0.5, v - 0.5) - 0.465
            : sdRoundedRect(u, v, 0.5, 0.5, 0.46, 0.46, 0.19);
        const bgAlpha = Math.max(0, Math.min(1, 0.5 - bgDist / (1.2 / size)));
        if (bgAlpha > 0) {
          // Dark studio canvas #181214 with subtle center lift #241B1E
          const radial = Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) * 1.45);
          const br = 24 + radial * 14;
          const bg = 18 + radial * 10;
          const bb = 20 + radial * 12;
          blendOver(out, br, bg, bb, bgAlpha);

          // Subtle sakura rim accent
          const rim = Math.max(0, 1 - Math.abs(bgDist) / (1.8 / size)) * 0.22;
          if (rim > 0) blendOver(out, 255, 143, 163, rim * bgAlpha);
        }
      }

      const dBrace = Math.min(sdPolyline(px, py, LEFT_BRACE), sdPolyline(px, py, RIGHT_BRACE));
      const dCursor = sdPolyline(px, py, CURSOR);
      const dAccent = Math.min(dBrace, dCursor) - strokeHalf;
      const dChevron = sdPolyline(px, py, CHEVRON) - strokeHalf;

      const accentA = Math.max(0, Math.min(1, 0.5 - dAccent / aa));
      if (accentA > 0) {
        blendOver(out, 255, 143, 163, accentA);
      }
      const chevA = Math.max(0, Math.min(1, 0.5 - dChevron / aa));
      if (chevA > 0) {
        blendOver(out, 247, 239, 241, chevA);
      }

      const idx = (y * size + x) * 4;
      rgba[idx] = Math.round(Math.min(255, Math.max(0, out[0])));
      rgba[idx + 1] = Math.round(Math.min(255, Math.max(0, out[1])));
      rgba[idx + 2] = Math.round(Math.min(255, Math.max(0, out[2])));
      rgba[idx + 3] = Math.round(Math.min(255, Math.max(0, out[3] * 255)));
    }
  }
  return encodePngRgba(size, size, rgba);
}

const DENSITIES = [
  { name: 'mdpi', legacy: 48, fg: 108 },
  { name: 'hdpi', legacy: 72, fg: 162 },
  { name: 'xhdpi', legacy: 96, fg: 216 },
  { name: 'xxhdpi', legacy: 144, fg: 324 },
  { name: 'xxxhdpi', legacy: 192, fg: 432 },
];

for (const d of DENSITIES) {
  const dir = path.join(RES_DIR, `mipmap-${d.name}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'ic_launcher.png'), renderIcon(d.legacy, 'square'));
  fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), renderIcon(d.legacy, 'round'));
  fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), renderIcon(d.fg, 'foreground'));
}

console.log('Generated 15 custom Bitloop {>_} Android launcher PNGs across mdpi..xxxhdpi.');
