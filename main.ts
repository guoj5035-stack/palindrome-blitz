// Palindrome Blitz: count the lines of /input/<id>.in that read the same
// backwards as forwards, and write the count to /output/<id>.out.
// One lowercase word per line; empty lines and CRLF endings are ignored.
//
// Strategy, chosen by a short probe of the first lines:
//  - many short lines: a SWAR scan finds line feeds four bytes at a time
//    (zero-byte detection on 32-bit words), checking each word in place;
//  - few long lines: Buffer.indexOf (native memchr) finds the line feeds.
// Words longer than 48 letters are checked by reversing a copy of their
// second half natively and comparing it with the first half.
const fs = require('node:fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inDir)[0];
const buf = fs.readFileSync(inDir + '/' + name);
const n = buf.length;

// 1 when buf[start..end) is a non-empty palindrome, else 0. A trailing CR
// (the CR of a CRLF line end, or a lone-CR empty line) is not part of it.
function checkLine(start, end) {
  let e = end;
  if (e > start && buf[e - 1] === 13) e--;
  const len = e - start;
  if (len === 1) return 1;
  if (len === 2) return buf[start] === buf[start + 1] ? 1 : 0;
  if (len === 3) return buf[start] === buf[start + 2] ? 1 : 0;
  if (len < 1) return 0;
  if (len > 48) {
    const half = len >> 1;
    const rev = Buffer.from(buf.subarray(e - half, e)).reverse();
    return rev.equals(buf.subarray(start, start + half)) ? 1 : 0;
  }
  let a = start;
  let b = e - 1;
  while (a < b) {
    if (buf[a++] !== buf[b--]) return 0;
  }
  return 1;
}

let count = 0;

// Probe: average length of the first lines decides the scan.
let pos = 0;
let lines = 0;
while (lines < 32 && pos < 65536 && pos < n) {
  const e = buf.indexOf(10, pos);
  if (e < 0) {
    pos = n;
    break;
  }
  pos = e + 1;
  lines++;
}

if (lines === 0 || pos / lines > 200) {
  // Few long lines: native memchr per line.
  let start = 0;
  while (start < n) {
    let end = buf.indexOf(10, start);
    if (end < 0) end = n;
    count += checkLine(start, end);
    start = end + 1;
  }
} else {
  // Many short lines: SWAR line-feed scan over 32-bit words. The input
  // holds only a-z, CR and LF, so the zero-byte test below flags exactly
  // the LF bytes (a borrow false positive would need a 0x0b byte).
  const off = buf.byteOffset % 4;
  const words = (n + off) >> 2;
  const u32 = new Uint32Array(buf.buffer, buf.byteOffset - off, words);
  let start = 0;
  for (let k = 0; k < words; k++) {
    const x = u32[k] ^ 0x0a0a0a0a;
    let f = (x - 0x01010101) & ~x & 0x80808080;
    while (f) {
      const idx = (k << 2) + ((31 - Math.clz32(f & -f)) >> 3) - off;
      f &= f - 1;
      if (idx < start) continue; // padding before the buffer's first byte
      count += checkLine(start, idx);
      start = idx + 1;
    }
  }
  for (let i = Math.max(0, (words << 2) - off); i < n; i++) {
    if (buf[i] === 10) {
      count += checkLine(start, i);
      start = i + 1;
    }
  }
  if (start < n) count += checkLine(start, n);
}

fs.writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', count + '\n');
