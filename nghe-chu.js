'use strict';
/* Chia câu theo khoảng lặng, tách chữ của bài và khớp chữ với tiếng. Lấy từ app Luyện nghe. */
const FR = 0.01;                   // mỗi khung phân tích = 10 ms
let rms = null, segs = [], origSegs = [], dur = 0;
function computeSegs(r, sens, minSilMs) {
  const n = r.length; if (!n) return [{ s: 0, e: dur }];
  const sorted = Float32Array.from(r).sort(), p = q => sorted[Math.floor(q * (n - 1))];
  const floor = p(0.05), peak = p(0.98), thr = floor + (peak - floor) * sens;
  const minF = Math.max(1, Math.round(minSilMs / 1000 / FR)), lead = Math.round(0.15 / FR), minLen = Math.round(0.6 / FR);
  const bounds = [0];
  for (let i = 0; i < n;) {
    if (r[i] < thr) {
      let j = i; while (j < n && r[j] < thr) j++;
      if (j - i >= minF && i > 0 && j < n) bounds.push(Math.max(i, j - lead)); // cắt ngay trước khi tiếng nói bắt đầu
      i = j;
    } else i++;
  }
  const b2 = [0];
  for (const b of bounds.slice(1)) if (b - b2[b2.length - 1] >= minLen) b2.push(b);
  if (n - b2[b2.length - 1] < minLen && b2.length > 1) b2.pop();
  b2.push(n);
  const segs = b2.slice(0, -1).map((b, k) => {
    const e = b2[k + 1]; let v = 0, g = 0;
    for (let i = b; i < e; i++) if (r[i] >= thr) v++;
    for (let i = e - 1; i >= b && r[i] < thr; i--) g++;
    return { s: b * FR, e: e * FR, v: v * FR, gap: g * FR };   // v = thời gian có tiếng, gap = khoảng lặng cuối đoạn
  });
  segs[segs.length - 1].e = Math.max(segs[segs.length - 1].e, dur);
  return segs;
}
// Bài nghe thường đọc bài khóa trước, nghỉ dài, rồi đọc từng từ mới. Trả về giây bắt đầu phần từ vựng:
// 0 = cả tệp là từ vựng, -1 = không có phần từ vựng.
function timTuVung(r, fr = FR) {
  const o = [], n = r.length, x = Float32Array.from(r).sort(), p = q => x[Math.floor(q * (n - 1))];
  const nguong = p(.05) + (p(.98) - p(.05)) * .06, lang = Math.round(.3 / fr);
  for (let i = 0; i < n;) {        // các tiếng cách nhau từ 0,3 giây
    if (r[i] < nguong) { i++; continue; }
    let l = i; for (let j = i; j < n && j - l <= lang; j++) if (r[j] >= nguong) l = j;
    if ((l - i) * fr >= .1) o.push({s: i * fr, e: (l + 1) * fr});
    i = l + 1;
  }
  const giua = a => [...a].sort((a, b) => a - b)[a.length >> 1], nghi = o.slice(1).map((d, i) => d.s - o[i].e);   // nghi[i]: trước tiếng i + 1
  if (o.length < 6 || nghi.filter(g => g > 4.5).length > 2) return -1;   // nhiều lần chừa thời gian làm bài: bài tập nghe
  let tot = -1, dai = 1.45;
  for (let i = 3; i <= o.length - 3; i++) {
    const d = o.slice(i).map(g => g.e - g.s), k = nghi.slice(i);
    if (nghi[i - 1] > dai && (giua(d) <= 1.05 && Math.max(...d) <= 2 || nghi[i - 1] > 2.1 && Math.max(...d) <= 1.5) && giua(k) >= .8 && k.filter(g => g >= .7).length >= k.length * .75) { dai = nghi[i - 1]; tot = i; }
  }
  // phần đầu cũng nghỉ dài và ít tiếng, không phải lời nói liền: cả tệp là từ vựng
  const dau = tot < 0 ? o : o.slice(0, tot), coTieng = dau.reduce((a, g) => a + g.e - g.s, 0) / (dau.at(-1).e - dau[0].s);
  if (o.length >= 12 && coTieng <= .54 && giua(nghi.slice(0, dau.length - 1)) >= 1.17) return 0;
  return tot < 0 ? -1 : Math.max(0, o[tot].s - .15);
}
// Dòng chữ được gắn với câu audio theo 3 cách (ưu tiên từ trên xuống):
//  1. 'sync' : chữ có mốc thời gian [mm:ss.cc] (đồng bộ bằng tay)  -> chính xác
//  2. 'count': số dòng/câu chữ bằng đúng số câu audio                -> gắn 1:1
//  3. 'auto' : gộp các đoạn audio nhỏ cho khớp độ dài từng dòng chữ  -> ước lượng
let txtRaw = '', txtView = { head: '', lines: [] }, txtOff = 0, txtN = 0, txtMode = '', txtHl = -2, txtTitleVi = '', txtHasVi = false;
// Hội thoại: "男：你好！", "A: …", "王小明：…" -> tách tên người nói
const SPK_RE = /^\s*([A-Za-z]{1,3}|[^\s：:，。！？,.!?\d\[\]（）()]{1,6})\s*[：:]\s*(.+)$/;
const TS_RE = /^\[(\d+):(\d{1,2}(?:\.\d+)?)\]\s*/;
const fmtTs = t => { t = Math.max(0, t); const m = Math.floor(t / 60); return `[${String(m).padStart(2, '0')}:${(t - m * 60).toFixed(2).padStart(5, '0')}]`; };
function parseLine(l) { const m = l.match(SPK_RE); return m ? { sp: m[1], text: m[2].trim() } : { sp: '', text: l }; }
const isTitle = s => s.startsWith('#') || (!/[。！？!?」”"]$/.test(s) && !SPK_RE.test(s));

// Chữ Hán và bản dịch lưu chung 1 file, ngăn bởi dòng "=== Tiếng Việt ==="
const VI_SEP = '=== Tiếng Việt ===';
function splitRaw(s) {
  const m = s.match(/^\s*={3,}\s*Ti[eế]ng Vi[eệ]t\s*={0,}\s*$/im);
  return m ? { zh: s.slice(0, m.index).trim(), vi: s.slice(m.index + m[0].length).trim() } : { zh: s.trim(), vi: '' };
}
const joinRaw = (zh, vi) => zh.trim() + (vi.trim() ? `\n\n${VI_SEP}\n${vi.trim()}` : '');

// Phân tích chữ: {title, lines, bySent, endT, timed, viN}; mỗi dòng có .vi (nghĩa tiếng Việt) nếu có
function parseText(full) {
  const { zh: s, vi } = splitRaw(full);
  const P = parseZh(s);
  const V = vi.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const nL = P.lines.length, nB = P.bySent.length, T = !!P.title;
  const setLines = (arr, withT) => { if (withT) P.title.vi = arr[0]; P.lines.forEach((l, k) => { l.vi = arr[k + (withT ? 1 : 0)] || ''; }); };
  const setPieces = (arr, withT) => {
    if (withT) P.title.vi = arr[0];
    P.bySent.forEach((b, k) => { b.vi = arr[k + (withT ? 1 : 0)] || ''; });
    P.lines.forEach((l, oi) => { l.vi = P.bySent.filter(b => b.oi === oi).map(b => b.vi).join(' '); });
  };
  let byPiece = false;
  if (V.length === nL || (T && V.length === nL + 1)) setLines(V, V.length > nL);      // mỗi dòng dịch ↔ 1 dòng chữ
  else {   // bản dịch dán thành đoạn liền -> tách theo câu rồi khớp
    const Sv = V.flatMap(splitVi);
    if (Sv.length === nL || (T && Sv.length === nL + 1)) setLines(Sv, Sv.length > nL);
    else if (Sv.length === nB || (T && Sv.length === nB + 1)) { setPieces(Sv, Sv.length > nB); byPiece = true; }
    else setLines(V, T && V.length > nL);
  }
  if (!byPiece) P.lines.forEach((l, oi) => {   // 1 dòng chữ bị tách thành nhiều câu -> tách luôn nghĩa nếu số câu khớp
    const ps = P.bySent.filter(b => b.oi === oi), vs = splitVi(l.vi || '');
    ps.forEach((b, i) => { b.vi = vs.length === ps.length ? vs[i] : (b.last ? l.vi : ''); });
  });
  P.viN = V.length; P.viOk = P.lines.every(l => l.vi);
  return P;
}
// tách câu tiếng Việt: sau . ! ? … có khoảng trắng (không tách số như 3.5)
const splitVi = s => s.split(/(?<=[.!?…。！？])\s+/).map(x => x.trim()).filter(Boolean);
function parseZh(s) {
  let raw = s.split(/\r?\n/).map(x => x.trim()).filter(Boolean).map(x => {
    const m = x.match(TS_RE); return m ? { t: +m[1] * 60 + +m[2], s: x.slice(m[0].length).trim() } : { t: null, s: x };
  });
  let endT = null;
  if (raw.length && !raw[raw.length - 1].s && raw[raw.length - 1].t != null) endT = raw.pop().t;   // dòng chỉ có mốc = kết thúc
  raw = raw.filter(x => x.s);
  let title = null;
  if (raw.length > 1 && isTitle(raw[0].s)) { title = { sp: '', text: raw[0].s.replace(/^#+\s*/, ''), title: true, t: raw[0].t }; raw = raw.slice(1); }
  const lines = raw.map(x => ({ ...parseLine(x.s), t: x.t }));
  const bySent = lines.flatMap((l, oi) => {
    const ps = l.text.split(/(?<=[。！？!?；;])/).map(x => x.trim()).filter(Boolean);
    return ps.map((t, i) => ({ sp: l.sp, text: t, cont: i > 0 && !!l.sp, oi, last: i === ps.length - 1 }));   // cont: câu tiếp theo của cùng người nói
  });
  const timed = lines.length > 0 && lines.every(l => l.t != null);
  return { title, lines, bySent, endT, timed };
}

// Gộp đoạn audio (origSegs) thành L nhóm khớp trọng số chữ w[] (quy hoạch động, thử nhiều tốc độ nói)
function alignSegs(o, w) {
  const B = o.length, L = w.length; if (!L || B < L) return null;
  const V = [0]; for (const x of o) V.push(V[V.length - 1] + Math.max(x.v, 0.05));
  const bpen = k => k >= B ? 0 : 0.35 * (1 - Math.min(o[k - 1].gap, 0.8) / 0.8);   // ưu tiên cắt ở khoảng lặng dài
  const MAXS = 14; let best = null;
  for (let ri = 0; ri < 26; ri++) {
    const r = 0.1 * Math.pow(5, ri / 25);          // 0.1 → 0.5 giây / chữ
    const prior = 0.4 * Math.log(r / 0.25) ** 2;
    let prev = new Float64Array(B + 1).fill(Infinity), cur;
    for (let k = 0; k <= Math.min(3, B); k++) prev[k] = 0.6 * k;        // cho phép bỏ qua ≤3 đoạn đầu (lời giới thiệu)
    const back = [];
    for (let i = 0; i < L; i++) {
      cur = new Float64Array(B + 1).fill(Infinity); const bk = new Int32Array(B + 1).fill(-1);
      for (let k = 1; k <= B; k++) for (let j = Math.max(0, k - MAXS); j < k; j++) {
        if (prev[j] === Infinity) continue;
        const c = prev[j] + Math.log((V[k] - V[j]) / (w[i] * r)) ** 2 + bpen(k);
        if (c < cur[k]) { cur[k] = c; bk[k] = j; }
      }
      back.push(bk); prev = cur;
    }
    for (let k = L; k <= B; k++) {
      const c = (prev[k] + prior) / L;
      if (c < (best?.cost ?? Infinity)) {
        const ks = [k]; for (let i = L - 1; i >= 0; i--) ks.unshift(back[i][ks[0]]);
        best = { cost: c, ks };
      }
    }
  }
  return best;
}
const weight = s => Math.max(1, (s.match(/[㐀-鿿]/g) || []).length + (s.match(/[A-Za-z0-9]+/g) || []).length * 1.5);

function applyText() {
  segs = origSegs.slice(); txtOff = 0; txtN = 0; txtMode = '';
  const P = parseText(txtRaw), T = P.title ? [P.title] : [];
  txtTitleVi = P.title?.vi || ''; txtHasVi = P.viN > 0;
  txtView = { head: P.title?.text || '', lines: P.lines.length < 3 && P.bySent.length > P.lines.length ? P.bySent : P.lines };
  if (!origSegs.length || !P.lines.length) return;
  const o = origSegs, n = o.length;
  if (P.timed) {   // 1. có mốc thời gian
    const L = (P.title?.t != null ? [P.title] : []).concat(P.lines);
    const nextB = t => (o.find(x => x.s > t + 0.5) || { s: dur }).s;
    const mine = L.map((l, i) => ({ s: l.t, e: i + 1 < L.length ? L[i + 1].t : (P.endT ?? nextB(l.t)) }));
    const endT = mine[mine.length - 1].e;
    const pre = o.filter(x => x.e <= mine[0].s + 0.05).map(x => ({ ...x, e: Math.min(x.e, mine[0].s) }));
    const post = o.filter(x => x.s >= endT - 0.05);
    if (post.length) post[0] = { ...post[0], s: endT };
    segs = [...pre, ...mine, ...post].filter(x => x.e - x.s > 0.05);
    txtOff = pre.filter(x => x.e - x.s > 0.05).length; txtN = L.length; txtMode = 'sync';
    txtView = { head: P.title && P.title.t == null ? P.title.text : '', lines: L };
    return;
  }
  for (const c of [P.lines, P.bySent]) {   // 2. đếm khớp đúng
    if (c.length === n) { txtView = { head: P.title?.text || '', lines: c }; txtN = n; txtMode = 'count'; return; }
    if (T.length && c.length + 1 === n) { txtView = { head: '', lines: [...T, ...c] }; txtN = n; txtMode = 'count'; return; }
  }
  let best = null;                          // 3. tự khớp
  for (const c of [P.lines, P.bySent]) for (const withT of T.length ? [true, false] : [false]) {
    const L = withT ? [...T, ...c] : c;
    const a = alignSegs(o, L.map(l => weight(l.text)));
    if (a && (!best || a.cost < best.a.cost)) best = { a, L, withT };
  }
  if (!best) return;
  const ks = best.a.ks;
  const mine = best.L.map((_, i) => ({ s: o[ks[i]].s, e: o[ks[i + 1] - 1].e }));
  segs = [...o.slice(0, ks[0]), ...mine, ...o.slice(ks[ks.length - 1])];
  txtOff = ks[0]; txtN = best.L.length; txtMode = 'auto';
  txtView = { head: best.withT ? '' : (P.title?.text || ''), lines: best.L };
}
