'use strict';
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const kep = (v, a, b) => Math.max(a, Math.min(b, v));
const phutGiay = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LA_AUDIO = /\.(mp3|m4a|wav|ogg|oga|flac|aac|opus|webm|mp4)$/i;
const soSanh = new Intl.Collator('vi', {numeric: true, sensitivity: 'base'}).compare;
const diDong = matchMedia('(max-width:760px)');
let toastT;
function toast(s) { $('#toast').textContent = s; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').textContent = '', 6000); }
const doc = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const S = {tocDo: 1, lap: 1, nghi: 0, lapBai: false, dungCau: false, zh: true, vi: true, mot: false, phan: 'khoa', phong: diDong.matches ? 10 : 20, ...doc('tt-nghe', {})};
const luuS = () => ghi('tt-nghe', S);
const viTri = id => doc('tt-nghe:' + id, {}), luuVT = (id, o) => ghi('tt-nghe:' + id, {...viTri(id), ...o});
/* Mỗi tệp thường có bài khóa rồi tới từ vựng. Điểm chia (giây): tự đặt > đo sẵn > tự tính khi mở. 0 = toàn từ vựng, -1 = không có từ vựng */
const PHAN = {khoa: 'Bài khóa', tu: 'Từ vựng', ca: 'Cả bài'};
if (!Object.hasOwn(PHAN, S.phan)) S.phan = 'khoa';
const mocCua = b => viTri(b.id).moc ?? MOC_SAN[b.goc + '|' + b.co] ?? viTri(b.id).tuMoc;
const coPhan = b => { const m = mocCua(b); return m === undefined || S.phan === 'ca' || (S.phan === 'tu' ? m !== -1 : m !== 0); };
const khoaT = () => S.phan === 'ca' ? 't' : 't_' + S.phan;   // chỗ đang nghe nhớ riêng từng phần

/* ---------- Kho bài: bản ghi và tệp nằm trong IndexedDB của máy này ---------- */
let khoP;
const kho = () => khoP ??= new Promise((ok, loi) => {
  const r = indexedDB.open('tt-nghe', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('bai', {keyPath: 'id'}); r.result.createObjectStore('tep'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => loi(r.error);
});
async function lam(che, viec) {    // một giao dịch trên cả hai kho, trả về kết quả của yêu cầu
  const d = await kho();
  return new Promise((ok, loi) => {
    const t = d.transaction(['bai', 'tep'], che), q = viec(t.objectStore('bai'), t.objectStore('tep'));
    t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => loi(t.error);
  });
}
const MUC_SAN = ['HSK 4 - Quyển 1', 'HSK 4 - Quyển 2', 'HSK 3'];   // các mục luôn hiện, kể cả khi chưa có bài
let mucThem = '';                  // mục đang bấm "Thêm tệp vào mục"
let cac = [];                      // {id, ten, nhom, co, chu}
const xep = () => cac.sort((a, b) => soSanh(a.nhom, b.nhom) || soSanh(a.ten, b.ten));
const luuNhieu = async ds => { ds.forEach(b => b.sua = Date.now()); await lam('readwrite', k => { ds.forEach(b => k.put(b)); }); henDongBo(); };
const luuBai = b => luuNhieu([b]);

async function them(tep, muc = '') {
  const moi = [...tep], am = moi.filter(f => LA_AUDIO.test(f.name) || (/^audio\//.test(f.type) && !/\.txt$/i.test(f.name)));
  const chu = moi.filter(f => /\.txt$/i.test(f.name));
  const tach = f => { const p = (f.webkitRelativePath || f.name).split('/'), n = p.pop(); if (p.length > 1) p.shift(); return {nhom: muc || p.join(' / '), ten: n.replace(/\.[^.]+$/, '')}; };
  let so = 0, bo = 0, cuoi; const le = [];
  try {
    for (const f of am) {
      const {nhom, ten} = tach(f);
      if (cac.some(b => b.goc === ten && b.co === f.size)) { bo++; continue; }
      $('#dung').textContent = `Đang lưu ${so + 1}/${am.length}: ${ten}`;
      const b = {id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ten, goc: ten, nhom, co: f.size, chu: '', sua: Date.now()};
      const du = new Blob([await f.arrayBuffer()], {type: f.type || 'audio/mpeg'});
      await lam('readwrite', (k, t) => { t.put(du, b.id); return k.put(b); });
      cac.push(b); so++; cuoi = b; if (!nhom) le.push(b);
    }
    for (const f of chu) {
      const {ten} = tach(f), b = cac.find(x => x.goc === ten || x.ten === ten);
      if (b) { b.chu = (await f.text()).trim(); await luuBai(b); if (nay === b) { txtRaw = chuCua(b); khopChu(); } }
    }
    toast(so ? `Đã thêm ${so} bài.${bo ? ` Bỏ qua ${bo} bài đã có.` : ''}` : bo ? 'Các bài này đã có trong danh sách.' : chu.length ? 'Đã đọc tệp chữ.' : 'Không thấy tệp nghe nào (mp3, m4a, wav, ogg, flac, aac, opus).');
  } catch (e) { toast(e?.name === 'QuotaExceededError' ? `Máy hết chỗ lưu. Đã thêm ${so} bài.` : 'Không lưu được tệp: ' + (e?.message || 'trình duyệt chặn bộ nhớ')); }
  xep(); veDs();
  if (so === 1 && am.length === 1) location.hash = cuoi.id;
  else if (le.length) hoiMuc(le, '');
  navigator.storage?.persist?.(); henDongBo();
}
function veDs() {
  const q = $('#tim').value.trim().toLowerCase(), nhom = [...new Set([...cac.map(b => b.nhom), ...MUC_SAN])].sort(soSanh), mo = new Set(doc('tt-nghe-mo', []));
  $('#tim').hidden = cac.length < 6;
  $('#ds').innerHTML = cac.length ? '' : '<p>Chưa có bài nào. Bấm Thêm tệp nghe hoặc Thêm cả thư mục. Tệp tự lên máy chủ, mở app ở máy khác là thấy.</p>';
  for (const n of nhom) {
    const ds = cac.filter(b => b.nhom === n && coPhan(b) && (!q || (b.nhom + ' ' + b.ten).toLowerCase().includes(q)));
    if (!ds.length && (q || !MUC_SAN.includes(n))) continue;
    const rong = !cac.some(b => b.nhom === n);
    const d = document.createElement('details'); d.className = 'nhom';
    d.open = !!q || rong || !cac.some(b => b.nhom !== n) || mo.has(n) || nay?.nhom === n;
    d.innerHTML = `<summary><b>${esc(n || 'Chưa xếp mục')}</b> <small>${ds.length} bài</small></summary><div class="row">${n ? '<label class="btn themMuc" for="tep">Thêm tệp vào mục</label>' : ''}${!rong ? `<button class="datMuc">${n ? 'Đổi tên mục' : 'Đặt tên mục'}</button>` : ''}</div>${ds.map(b => `<a href="#${b.id}" ${b === nay ? 'aria-current="true"' : ''}>${esc(b.ten)}${b.thieu ? '<small>chưa tải về</small>' : ''}</a>`).join('')}`;
    d.querySelector('.themMuc')?.addEventListener('click', () => mucThem = n);
    if (!rong) d.querySelector('.datMuc').onclick = () => hoiMuc(cac.filter(b => b.nhom === n), n);
    d.ontoggle = () => { if (q) return; const m = new Set(doc('tt-nghe-mo', [])); d.open ? m.add(n) : m.delete(n); ghi('tt-nghe-mo', [...m]); };
    $('#ds').append(d);
  }
  $('#dung').textContent = cac.length ? `${cac.length} bài, ${(cac.reduce((a, b) => a + (b.thieu ? 0 : b.co), 0) / 1048576).toFixed(1).replace('.', ',')} MB trên máy này` : '';
}

/* ---------- Trình phát ----------
   Khi tắt màn hình, điện thoại dừng hoặc làm chậm JavaScript. Vì vậy phần lặp không điều khiển bằng hẹn giờ:
   app ghép sẵn một luồng âm thanh gồm câu đã lặp đủ số lần và khoảng nghỉ, rồi để máy phát luồng đó (audio.loop khi lặp mãi).
   Không lặp thì phát thẳng tệp gốc. */
const audio = new Audio(); audio.preload = 'auto';
audio.preservesPitch = audio.webkitPreservesPitch = true;
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
const TRAN = 100e6;                // luồng ghép tối đa khoảng 100 MB mỗi khúc
let urlTep = null, pcmCa = null, rmsCa = null, durCa = 0, lech = 0;   // cả tệp; pcm, rms, dur, urlGoc là phần đang nghe, bắt đầu từ giây lech
let nay = null, urlGoc = null, pcm = null, sr = 24000, chuan = 1, luotTai = 0, doi = 0;
let ab = null, keo = null, cau = 0, xongCau = null, lanThu = 1, truocDo = 0, db = null;
let kh = {khoa: '', ds: null, url: null, het: true}, cho = null, can = true;
const xem = {s: 0, dai: S.phong};
const cauTai = t => { let k = 0; for (let i = 0; i < segs.length; i++) if (segs[i].s <= t) k = i; else break; return k; };

function wav(manh, tong) {         // manh: các đoạn Int16Array, tong: tổng số mẫu
  const h = new DataView(new ArrayBuffer(44)), c = (o, s) => [...s].forEach((x, i) => h.setUint8(o + i, x.charCodeAt(0)));
  c(0, 'RIFF'); h.setUint32(4, 36 + tong * 2, true); c(8, 'WAVEfmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true);
  h.setUint32(24, sr, true); h.setUint32(28, sr * 2, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); c(36, 'data'); h.setUint32(40, tong * 2, true);
  return new Blob([h.buffer, ...manh], {type: 'audio/wav'});
}
function ghep(cacDoan, lan) {      // cacDoan: [{s, e, cau}] → luồng và bảng đối chiếu thời gian
  const manh = [], ds = []; let p = 0;
  for (const g of cacDoan) {
    const m = pcm.subarray(Math.round(g.s * sr), Math.round(g.e * sr));
    const n = Math.round((S.nghi < 0 ? g.e - g.s : S.nghi) * sr), im = n ? new Int16Array(n) : null;
    for (let l = 1; l <= lan; l++) {
      ds.push({p: p / sr, s: g.s, e: g.e, cau: g.cau, lan: l});
      manh.push(m); p += m.length;
      if (im) { manh.push(im); p += n; }
    }
  }
  return {ds, blob: wav(manh, p)};
}
function chonLuong(i) {            // luồng cần phát để nghe câu i với cài đặt hiện tại
  const goc = !pcm || db || (!ab && S.lap === 1 && !S.nghi);
  if (goc) return {khoa: 'goc', ds: null, url: urlGoc, het: true};
  const chung = [doi, S.nghi, ab ? `${ab.s}-${ab.e}` : S.lap].join('|');
  if (ab || !S.lap) {
    const khoa = chung + '|' + (ab ? '' : i);
    if (kh.khoa === khoa) return kh;
    return {khoa, ...ghep([ab ? {...ab, cau: cauTai(ab.s + .02)} : {...segs[i], cau: i}], 1), mai: true, het: false};
  }
  if (kh.chung === chung && i >= kh.tu && i < kh.den) return kh;
  const co = g => (g.e - g.s + (S.nghi < 0 ? g.e - g.s : S.nghi)) * S.lap * sr * 2;
  let tu = segs.reduce((a, g) => a + co(g), 0) <= TRAN ? 0 : i, den = tu, n = 0;
  while (den < segs.length && (den === tu || n + co(segs[den]) <= TRAN)) n += co(segs[den++]);
  return {khoa: chung + '|' + tu, chung, tu, den, ...ghep(segs.slice(tu, den).map((g, k) => ({...g, cau: tu + k})), S.lap), het: tu === 0 && den === segs.length};
}
const lapLuong = () => audio.loop = !db && (kh.mai || (kh.het && (S.lapBai || (!pcm && !S.lap))));
function toi(t, i = cauTai(t + .02), phat = !audio.paused) {   // tới giây t của bài gốc, trong câu i
  if (!nay) return;
  t = kep(t, 0, Math.max(0, dur - .05));
  if (ab && (t < ab.s - .01 || t > ab.e)) { ab = null; $('#boAB').hidden = true; }
  cau = truocDo = i; xongCau = null; lanThu = 1;
  const m = chonLuong(i), moi = m !== kh && (m.khoa !== kh.khoa || m.url !== kh.url || m.blob);
  let ct = t;
  if (m.ds) { const e = m.ds.find(x => ab || x.cau === i) || m.ds[0]; ct = e.p + kep(t - e.s, 0, Math.max(0, e.e - e.s - .02)); }
  if (moi) {
    if (kh.ds && kh.url) URL.revokeObjectURL(kh.url);
    if (m.blob) { m.url = URL.createObjectURL(m.blob); delete m.blob; }
    kh = m; cho = {t, ct};
    audio.src = m.url; audio.defaultPlaybackRate = audio.playbackRate = S.tocDo;
  } else if (cho) cho = {t, ct}; else audio.currentTime = ct;
  lapLuong();
  if (phat) audio.play().catch(() => {});
  can = true;
}
audio.addEventListener('loadedmetadata', () => { if (cho) { audio.currentTime = cho.ct; cho = null; } });
function dangO() {                 // đang ở giây nào của bài gốc
  if (cho) return cho.t;
  const ct = audio.currentTime;
  if (!kh.ds) return ct;
  let a = 0, b = kh.ds.length - 1;
  while (a < b) { const m = (a + b + 1) >> 1; if (kh.ds[m].p <= ct + .005) a = m; else b = m - 1; }
  const e = kh.ds[a]; lanThu = e.lan;
  dangO.cau = e.cau;
  return Math.min(e.e, e.s + Math.max(0, ct - e.p));
}
const phat = () => { if (nay) audio.play().catch(() => {}); };
const phatCau = i => { if (segs.length) { i = kep(i, 0, segs.length - 1); toi(segs[i].s, i, true); } };
function chayDung() {
  if (!nay) return;
  if (!audio.paused) return audio.pause();
  if (audio.ended) return toi(0, 0, true);
  xongCau = null; phat();
}
function ngheLai() {
  if (ab) return toi(ab.s, undefined, true);
  let i = xongCau ?? cau;
  if (xongCau == null && i > 0 && S.lap === 1 && dangO() - segs[i].s < .6 / S.tocDo) i--;   // vừa sang câu mới: nghe lại câu vừa xong
  phatCau(i);
}
const cauTruoc = () => phatCau((xongCau ?? cau) - 1), cauSau = () => phatCau((xongCau ?? cau) + 1);
function nhich(d) {
  if (!nay || cho) return;
  audio.currentTime = kep(audio.currentTime + d, 0, Math.max(0, (audio.duration || dur) - .05));
  const t = dangO(); cau = truocDo = kh.ds ? dangO.cau : cauTai(t + .02); xongCau = null; can = true;
}
audio.addEventListener('ended', () => {
  if (db) return;
  if (kh.ds && !kh.het && kh.den < segs.length) phatCau(kh.den);
  else if (S.lapBai) phatCau(0);
});
/* Hẹn giờ chỉ để vẽ, lưu chỗ đang nghe và "Dừng sau mỗi câu" */
let luuLuc = 0;
function theoDoi() {
  if (!nay || audio.paused || cho) return;
  const t = dangO(); cau = kh.ds ? dangO.cau : cauTai(t + .02);
  if (S.dungCau && !db && !kh.mai && cau === truocDo + 1) {
    const x = truocDo; audio.pause(); toi(segs[cau].s, cau, false); xongCau = x;
  }
  truocDo = cau;
  if (performance.now() - luuLuc > 3000) { luuLuc = performance.now(); luuCho(); }
  if (t < xem.s + xem.dai * .02 || t > xem.s + xem.dai * .92) xem.s = t - xem.dai * .1;
  xem.s = kep(xem.s, 0, Math.max(0, dur - xem.dai)); can = true;
}
setInterval(theoDoi, 30); audio.addEventListener('timeupdate', theoDoi);
const luuCho = () => { if (nay && dur && pcmCa) luuVT(nay.id, {[khoaT()]: dangO()}); };
audio.addEventListener('play', veNut); audio.addEventListener('pause', () => { veNut(); luuCho(); });

/* ---------- Mở bài ---------- */
async function giaiMa(buf) {       // về một kênh, 24 kHz (bài trên 20 phút: 16 kHz cho nhẹ máy)
  const muon = dur > 1200 ? 16000 : 24000; let c;
  try { c = new OfflineAudioContext(1, 1, muon); } catch { c = new OfflineAudioContext(1, 1, 44100); }
  const a = await c.decodeAudioData(buf), n = a.length, k = a.numberOfChannels, ra = new Int16Array(n);
  const kenh = Array.from({length: k}, (_, i) => a.getChannelData(i));
  for (let i = 0; i < n; i++) { let v = 0; for (const x of kenh) v += x[i]; ra[i] = kep(v / k, -1, 1) * 32767; }
  return {ra, sr: a.sampleRate};
}
function doTo(p, hz) {
  const buoc = Math.round(hz * FR), n = Math.ceil(p.length / buoc), ra = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; const a = i * buoc, b = Math.min(p.length, a + buoc); for (let k = a; k < b; k++) s += p[k] * p[k]; ra[i] = Math.sqrt(s / (b - a)) / 32767; }
  return ra;
}
async function moBai(b, tuPhat) {
  const lan = ++luotTai;
  luuCho(); if (db) dungDB(); audio.pause();
  if (kh.ds && kh.url) URL.revokeObjectURL(kh.url); if (urlGoc) URL.revokeObjectURL(urlGoc); if (urlTep) URL.revokeObjectURL(urlTep);
  nay = b; urlTep = pcmCa = rmsCa = null; durCa = lech = 0; pcm = rms = ab = xongCau = cho = null; segs = []; origSegs = []; dur = 0; cau = truocDo = 0; urlGoc = null; doi++;
  kh = {khoa: '', ds: null, url: null, het: true}; txtRaw = chuCua(b); vePhan();
  $('#phat').hidden = false; $('#ten').textContent = b.ten; $('#tt').textContent = 'Đang phân tích sóng âm…'; $('#boAB').hidden = true;
  ghi('tt-nghe-cuoi', b.id); veDs(); khopChu();
  let f; try { f = await lam('readonly', (k, t) => t.get(b.id)); } catch {}
  if (!f && b.tren) {
    if (lan === luotTai) $('#tt').textContent = 'Đang tải bài từ thư viện chung…';
    try { f = await taiVe(b); if (lan === luotTai) $('#tt').textContent = 'Đang phân tích sóng âm…'; }
    catch (e) { if (lan === luotTai) { $('#tt').textContent = 'Không tải được bài này: ' + e.message; nay = null; } return; }
  }
  if (lan !== luotTai) return;
  if (!f) { $('#tt').textContent = 'Không đọc được tệp nghe này. Hãy xóa bài rồi thêm lại.'; return; }
  urlGoc = urlTep = URL.createObjectURL(f);
  const cu = (viTri(b.id)[khoaT()] || 0) + (S.phan === 'tu' ? Math.max(0, mocCua(b) || 0) : 0);   // chỗ nghe dở, tính theo cả tệp
  await new Promise(ok => { audio.addEventListener('loadedmetadata', ok, {once: true}); audio.addEventListener('error', ok, {once: true}); kh = {khoa: 'goc', ds: null, url: urlGoc, het: true}; audio.src = urlGoc; audio.defaultPlaybackRate = audio.playbackRate = S.tocDo; if (cu) audio.addEventListener('loadedmetadata', () => { if (lan === luotTai && cu < audio.duration - 1) audio.currentTime = cu; }, {once: true}); if (tuPhat) phat(); });
  if (lan !== luotTai) return;
  dur = isFinite(audio.duration) ? audio.duration : 0;
  let loi = '';
  try { const r = await giaiMa(await f.arrayBuffer()); if (lan !== luotTai) return; pcm = r.ra; sr = r.sr; rms = doTo(pcm, sr); dur = pcm.length / sr; }
  catch { if (lan !== luotTai) return; loi = 'Trình duyệt không giải mã được tệp này: không có sóng âm và không lặp từng câu được.'; rms = new Float32Array(Math.ceil(dur / FR)); }
  $('#tt').textContent = loi;
  pcmCa = pcm; rmsCa = rms; durCa = dur;
  if (pcm && mocCua(b) === undefined) { luuVT(b.id, {tuMoc: +timTuVung(rms).toFixed(2)}); veDs(); }
  if (pcm) cat(audio.currentTime);
  vePhan();
  chuan = Float32Array.from(rms).sort()[Math.floor(.995 * (rms.length - 1))] || 1;
  xem.dai = kep(S.phong, 2, Math.max(2, dur)); xem.s = Math.max(0, audio.currentTime - xem.dai * .1);
  chiaLai();
  if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({title: b.ten + (S.phan === 'ca' ? '' : ' - ' + PHAN[S.phan]), artist: b.nhom || 'Luyện nghe tiếng Trung', artwork: [{src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png'}]}); } catch {}
}
/* Cắt lấy phần đang chọn. Phần cắt là một luồng riêng nên lặp, phát hết bài đều nằm gọn trong phần đó, kể cả khi tắt màn hình */
const chuCua = b => S.phan === 'tu' && mocCua(b) > 0 ? '' : b.chu || '';   // chữ của bài là chữ bài khóa
function khoang() {
  const m = nay && pcmCa ? mocCua(nay) : -1;
  return !(m > 0 && m < durCa - .3) || S.phan === 'ca' ? [0, durCa] : S.phan === 'tu' ? [m, durCa] : [0, m];
}
function cat(t) {                  // t: giây đang nghe, tính theo cả tệp
  const [a, z] = khoang(), ca = a === 0 && z === durCa, cu = urlGoc;
  if (ca && urlGoc === urlTep) return false;
  lech = a; pcm = ca ? pcmCa : pcmCa.subarray(Math.round(a * sr), Math.round(z * sr));
  rms = ca ? rmsCa : rmsCa.slice(Math.round(a / FR), Math.max(Math.round(a / FR) + 1, Math.round(z / FR))); dur = ca ? durCa : pcm.length / sr;
  urlGoc = ca ? urlTep : URL.createObjectURL(wav([pcm], pcm.length)); if (cu !== urlTep) URL.revokeObjectURL(cu);
  t = t >= a && t < z - .3 ? t - a : 0; cho = {t, ct: t}; ab = null; $('#boAB').hidden = true; segs = [];
  return true;
}
function doiPhan(p) {              // đổi phần muốn nghe, giữ chỗ nghe dở của từng phần
  if (db) dungDB();
  luuCho(); S.phan = p; luuS();
  if (nay) txtRaw = chuCua(nay);
  veDs(); vePhan(); if (nay && pcmCa) catLai(viTri(nay.id)[khoaT()] || 0);
}
function catLai(t) {               // t: giây trong phần
  if (!cat(khoang()[0] + t)) return;
  xem.dai = kep(S.phong, 2, Math.max(2, dur)); xem.s = 0; chiaLai(); vePhan();
}
function vePhan() {
  $$('.phan').forEach(o => {
    o.innerHTML = Object.entries(PHAN).map(([k, t]) => `<button data-p="${k}" aria-pressed="${k === S.phan}">${t}</button>`).join('');
    o.querySelectorAll('button').forEach(n => n.onclick = () => { if (n.dataset.p === S.phan) return; doiPhan(n.dataset.p); o.querySelector('[aria-pressed=true]').focus({preventScroll: true}); });
  });
  if (!nay) return;
  const m = mocCua(nay), loi = $('#tt').textContent;
  if (pcmCa || /^Bài này/.test(loi)) $('#tt').textContent = !pcmCa ? loi : S.phan === 'tu' && m === -1 ? 'Bài này không có phần từ vựng, đang phát cả bài.' : S.phan === 'khoa' && m === 0 ? 'Bài này chỉ có từ vựng, đang phát cả bài.' : '';
  $('#dongChu').hidden = $('#ttChu').hidden = S.phan === 'tu' && m > 0;
  $('#ttMoc').textContent = m > 0 ? `Phần từ vựng bắt đầu ở ${phutGiay(m)}. Nếu lệch, chọn Cả bài, mở câu có từ mới đầu tiên rồi bấm nút dưới.` : m === 0 ? 'Cả bài đang tính là từ vựng.' : 'Bài này đang tính là không có phần từ vựng.';
  $('#boMoc').hidden = viTri(nay.id).moc === undefined; $('#datMoc').disabled = !pcmCa;
}
function datMoc(v) { const t = lech + dangO(); audio.pause(); luuVT(nay.id, {moc: v, t_tu: 0, t_khoa: 0}); txtRaw = chuCua(nay); veDs(); if (!cat(t)) return vePhan(); xem.dai = kep(S.phong, 2, Math.max(2, dur)); xem.s = 0; chiaLai(); vePhan(); }
$('#datMoc').onclick = () => { if (!segs.length) return; const g = lech + segs[xongCau ?? cau].s; datMoc(g < .5 ? 0 : +g.toFixed(2)); toast(g < .5 ? 'Đã tính cả bài là từ vựng.' : `Đã đặt: từ vựng bắt đầu ở ${phutGiay(g)}.`); };
$('#boMoc').onclick = () => datMoc(undefined);
function chiaLai() {
  if (!nay || !rms) return;
  const v = viTri(nay.id), nhay = v.nhay ?? .12, lang = v.lang ?? 250;
  $('#nhay').value = nhay; $('#nhayV').textContent = nhay.toFixed(2); $('#lang').value = lang; $('#langV').textContent = lang + ' ms';
  origSegs = computeSegs(rms, nhay, lang); khopChu();
}
function khopChu() {               // chữ hoặc cách chia đổi: chia lại câu, giữ chỗ đang nghe
  const t = segs.length || cho ? dangO() : audio.currentTime;
  applyText(); segs.forEach(g => { g.e = Math.min(g.e, dur); });
  doi++; if (segs.length && urlGoc) toi(t);
  veChu();
}

/* ---------- Chữ của bài ---------- */
function veChu() {
  const {head, lines} = txtView, co = lines.length > 0, khop = txtN > 0, o = $('#chu'); txtHl = -2;
  const zh = S.zh || db, vi = S.vi && txtHasVi && !db;
  o.hidden = !co || !(zh || vi);
  o.className = [khop && 'khop', !zh && 'kZh', !vi && 'kVi', khop && S.mot && !db && 'mot'].filter(Boolean).join(' ');
  $('#lVi').hidden = !txtHasVi; $('#lMot').hidden = !khop; $('#dongBo').hidden = !co || !!db;
  $('#suaChu').textContent = txtRaw ? 'Sửa chữ bài' : 'Nhập chữ bài';
  $('#ttChu').textContent = !co ? 'Chưa có chữ cho bài này.' : txtMode === 'sync' ? `${txtN} câu, đã đồng bộ.` : txtMode === 'count' ? `${txtN} câu, khớp với tiếng.`
    : txtMode === 'auto' ? `${txtN} câu, app ước lượng chỗ khớp. Nếu lệch, bấm Đồng bộ bằng tay.` : `${lines.length} dòng chữ, chưa khớp được với tiếng.`;
  const dong = (l, i) => `<div class="ln${l.title ? ' ttl' : ''}" data-i="${i}">${khop ? `<span class="no">${i + 1}</span>` : ''}${l.sp ? `<span class="sp">${esc(l.sp)}</span>` : ''}<span class="zh" lang="zh-CN">${esc(l.text)}</span>${l.vi ? `<div class="vi">${esc(l.vi)}</div>` : ''}</div>`;
  o.innerHTML = (head ? `<div class="ttl"><span class="zh" lang="zh-CN">${esc(head)}</span>${txtTitleVi ? `<div class="vi">${esc(txtTitleVi)}</div>` : ''}</div>` : '') + lines.map(dong).join('');
  toSang();
}
function toSang() {
  const o = $('#chu'); if (o.hidden || (!txtN && !db)) return;
  const i = db ? db.i : (xongCau ?? cau) - txtOff; if (i === txtHl) return; txtHl = i;
  let d; o.querySelectorAll('.ln').forEach((e, k) => { e.classList.toggle('on', k === i); if (k === i) d = e; });
  if (!d || o.classList.contains('mot')) return;   // chỉ cuộn trong khung chữ
  if (d.offsetTop < o.scrollTop) o.scrollTop = d.offsetTop - 8;
  else if (d.offsetTop + d.offsetHeight > o.scrollTop + o.clientHeight) o.scrollTop = d.offsetTop + d.offsetHeight - o.clientHeight + 8;
}
$('#chu').onclick = e => { const d = e.target.closest('.ln'); if (d && txtN && !db) phatCau(txtOff + +d.dataset.i); };
const luuChu = async v => { nay.chu = txtRaw = v; khopChu(); try { await luuBai(nay); } catch { toast('Không lưu được chữ của bài.'); } };
const dem = () => { const P = parseText(joinRaw($('#oZh').value, $('#oVi').value)); $('#demChu').textContent = `${P.title ? `Tên bài: ${P.title.text}. ` : ''}${P.lines.length} dòng chữ.${!P.viN ? '' : P.viOk ? ' Tiếng Việt khớp đủ.' : ' Tiếng Việt chưa khớp hết: để mỗi câu dịch một dòng.'}`; };
$('#oZh').oninput = $('#oVi').oninput = dem;
$('#suaChu').onclick = () => { const r = splitRaw(txtRaw); $('#oZh').value = r.zh; $('#oVi').value = r.vi; dem(); $('#hopChu').returnValue = ''; $('#hopChu').showModal(); };
$('#hopChu').onclose = () => { if ($('#hopChu').returnValue === 'luu') luuChu(joinRaw($('#oZh').value, $('#oVi').value)); };
$('#taiChu').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([joinRaw($('#oZh').value, $('#oVi').value) + '\n'], {type: 'text/plain'})); a.download = nay.goc + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };

/* Đồng bộ bằng tay: nghe và bấm mỗi khi một dòng bắt đầu */
const TRE = .2;                    // bù phần tay bấm chậm
function batDB() {
  const P = parseText(txtRaw); audio.pause();
  ab = null; $('#boAB').hidden = true;
  db = {dong: [...(P.title ? [P.title] : []), ...P.lines], i: 0, moc: [], cuoi: false};
  txtView = {head: '', lines: db.dong}; veChu(); $('#thanhDB').hidden = false; veDB(); toi(0, 0, true);
}
function veDB() {
  const l = db.dong[db.i];
  $('#chuDB').textContent = db.cuoi ? 'Bấm khi dòng cuối vừa nói xong.' : `Dòng ${db.i + 1}/${db.dong.length}: bấm khi nghe bắt đầu "${l.text}"`;
  $('#boQua').hidden = db.cuoi || !l.title; $('#luiDB').disabled = !db.moc.length; txtHl = -2; toSang();
}
function danhDau(bo) {
  if (db.cuoi) {
    const t = dangO(), d = db; audio.pause();
    const ra = d.dong.map((l, i) => (d.moc[i] != null ? fmtTs(d.moc[i]) + ' ' : '') + (l.title ? '# ' : l.sp ? l.sp + '：' : '') + l.text);
    db = null; $('#thanhDB').hidden = true;
    return luuChu(joinRaw([...ra, fmtTs(t - TRE / 2)].join('\n'), splitRaw(txtRaw).vi));
  }
  db.moc[db.i] = bo ? null : Math.max(0, dangO() - TRE);
  if (db.i + 1 < db.dong.length) db.i++; else db.cuoi = true;
  veDB();
}
function luiDB() {
  if (db.cuoi) db.cuoi = false; else if (db.i) db.i--; else return;
  const t = db.moc[db.i] ?? dangO(); db.moc.length = db.i; toi(Math.max(0, t - 2), undefined, true); veDB();
}
function dungDB() { audio.pause(); db = null; $('#thanhDB').hidden = true; khopChu(); }
$('#dongBo').onclick = batDB; $('#danhDau').onclick = () => danhDau(false); $('#boQua').onclick = () => danhDau(true); $('#luiDB').onclick = luiDB; $('#huyDB').onclick = dungDB;

/* ---------- Vẽ sóng ---------- */
const song = $('#song'), tong = $('#tong');
const vua = c => { const d = devicePixelRatio || 1, w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return d; };
const caoNhat = (a, b) => { a = Math.max(0, a); b = Math.min(rms.length, Math.max(a + 1, b)); let m = 0; for (let i = a; i < b; i++) if (rms[i] > m) m = rms[i]; return Math.pow(Math.min(1, m / chuan), .8); };
function ve() {
  if (!nay || !song.clientWidth) return;
  const t = dangO(), M = getComputedStyle(document.documentElement), m = k => M.getPropertyValue('--' + k).trim();
  const [nhan, mo, vach, nen, doVach] = ['accent', 'muted', 'line', 'bg', 'red'].map(m);
  let d = vua(song), g = song.getContext('2d'), W = song.width, H = song.height; const s0 = xem.s, px = W / xem.dai, giua = H * .56;
  g.clearRect(0, 0, W, H); g.font = `${12 * d}px "Be Vietnam Pro",sans-serif`; g.textBaseline = 'top';
  segs.forEach((c, k) => {
    if (c.e < s0 || c.s > s0 + xem.dai) return;
    const a = (c.s - s0) * px, b = (c.e - s0) * px;
    if (k === cau) { g.globalAlpha = .16; g.fillStyle = nhan; g.fillRect(a, 0, b - a, H); g.globalAlpha = 1; } else if (k % 2) { g.fillStyle = nen; g.fillRect(a, 0, b - a, H); }
    g.fillStyle = vach; g.fillRect(a, 0, d, H);
    if (b - a > 26 * d) { g.fillStyle = k === cau ? nhan : mo; g.fillText(b - a > 62 * d ? 'Câu ' + (k + 1) : k + 1, a + 5 * d, 5 * d); }
  });
  for (const o of [ab, keo]) if (o) { g.globalAlpha = .28; g.fillStyle = nhan; g.fillRect((o.s - s0) * px, 0, (o.e - o.s) * px, H); g.globalAlpha = 1; }
  if (rms) for (let x = 0; x < W; x += 3 * d) {
    const a = s0 + x / px; if (a > dur) break;
    const h = Math.max(d, caoNhat(Math.floor(a / FR), Math.ceil((a + 3 * d / px) / FR)) * H * .4);
    g.fillStyle = a < t ? nhan : mo; g.fillRect(x, giua - h, 2 * d, h); g.globalAlpha = .45; g.fillRect(x, giua, 2 * d, h * .55); g.globalAlpha = 1;
  }
  g.fillStyle = doVach; g.fillRect((t - s0) * px - d, 0, 2 * d, H);
  d = vua(tong); g = tong.getContext('2d'); W = tong.width; H = tong.height; g.clearRect(0, 0, W, H);
  if (rms && dur) {
    for (let x = 0; x < W; x += 2 * d) { const a = x / W * dur, h = Math.max(d, caoNhat(Math.floor(a / FR), Math.ceil((a + 2 * d / W * dur) / FR)) * H * .42); g.fillStyle = a < t ? nhan : mo; g.fillRect(x, H / 2 - h, 1.2 * d, h * 2); }
    g.strokeStyle = nhan; g.lineWidth = 2 * d; g.strokeRect(s0 / dur * W + d, d, Math.min(1, xem.dai / dur) * W - 2 * d, H - 2 * d);
    g.fillStyle = doVach; g.fillRect(t / dur * W - d, 0, 2 * d, H);
  }
  toSang();
  $('#tNay').textContent = phutGiay(t); $('#tHet').textContent = phutGiay(dur);
  $('#cauNay').textContent = !segs.length ? '' : ab ? `Lặp đoạn ${phutGiay(ab.s)}–${phutGiay(ab.e)}` : `Câu ${cau + 1}/${segs.length}${!S.lap ? ', lặp mãi' : S.lap > 1 && pcm ? `, lần ${lanThu}/${S.lap}` : ''}`;
}
(function vong() { if (can) { can = false; ve(); } requestAnimationFrame(vong); })();
addEventListener('resize', () => can = true); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => can = true);

const giayTai = x => xem.s + x / song.clientWidth * xem.dai;
let cham = null, chamCuoi = 0;
song.onpointerdown = e => { song.setPointerCapture(e.pointerId); cham = {x: e.offsetX, t: giayTai(e.offsetX)}; };
song.onpointermove = e => { if (cham && pcm && !db && (cham.keo || Math.abs(e.offsetX - cham.x) > 8)) { cham.keo = true; const t = giayTai(e.offsetX); keo = {s: Math.max(0, Math.min(t, cham.t)), e: Math.min(dur, Math.max(t, cham.t))}; can = true; } };
song.onpointercancel = () => { cham = keo = null; can = true; };
song.onpointerup = () => {
  if (!cham) return;
  const c = cham, k = keo; cham = keo = null; can = true;
  if (c.keo) { if (k.e - k.s > .25) { ab = k; $('#boAB').hidden = false; toi(ab.s, undefined, true); } return; }
  if (performance.now() - chamCuoi < 320) phatCau(cauTai(c.t)); else toi(c.t);
  chamCuoi = performance.now();
};
song.addEventListener('wheel', e => { if (!dur) return; e.preventDefault(); phong(e.deltaY > 0 ? 1.25 : .8, e.offsetX); }, {passive: false});
let keoTong = false; const nhayTong = e => { if (dur) { const t = kep(e.offsetX / tong.clientWidth, 0, 1) * dur; toi(t); xem.s = kep(t - xem.dai / 2, 0, Math.max(0, dur - xem.dai)); } };
tong.onpointerdown = e => { tong.setPointerCapture(e.pointerId); keoTong = true; nhayTong(e); };
tong.onpointerup = tong.onpointercancel = () => keoTong = false;
tong.onpointermove = e => { if (keoTong && !(kh.ds && !kh.het)) nhayTong(e); };
function phong(f, x) {
  const W = song.clientWidth, a = x ?? W / 2, t = xem.s + a / W * xem.dai;
  xem.dai = kep(xem.dai * f, 2, Math.max(2, Math.min(900, dur || 900))); xem.s = kep(t - a / W * xem.dai, 0, Math.max(0, dur - xem.dai)); S.phong = xem.dai; luuS(); can = true;
}

/* ---------- Nút, phím, màn hình khóa ---------- */
function veNut() {
  $('#chay').innerHTML = `<svg viewBox="0 0 24 24"><path d="${audio.paused ? 'M7 4.5v15L19.5 12z' : 'M6.5 5h4v14h-4zM13.5 5h4v14h-4z'}"/></svg>`; $('#chay').setAttribute('aria-label', audio.paused ? 'Phát' : 'Dừng');
  $('#tocDo').textContent = S.tocDo.toFixed(2).replace('.', ',') + '×'; $('#lap').value = S.lap; $('#nghi').value = S.nghi; $('#lapBai').checked = S.lapBai; $('#dungCau').checked = S.dungCau;
  $('#hienZh').checked = S.zh; $('#hienVi').checked = S.vi; $('#motCau').checked = S.mot; can = true;
}
function dat(k, v) {               // đổi cài đặt rồi phát tiếp đúng chỗ đang nghe
  const t = dangO(), i = kh.ds && !cho ? dangO.cau : cau; S[k] = v; luuS();
  if (k === 'tocDo') audio.defaultPlaybackRate = audio.playbackRate = v;
  else if (k === 'lap' || k === 'nghi') { if (segs.length) toi(t, i); }
  else if (k === 'lapBai') lapLuong();
  else if (k !== 'dungCau') veChu();
  veNut();
}
const tocDo = d => dat('tocDo', Math.round(kep(S.tocDo + d, .5, 1.5) * 100) / 100);
const boAB = () => { if (ab) { const t = dangO(); ab = null; $('#boAB').hidden = true; toi(t); } };
const bam = {truoc: cauTruoc, lui: () => nhich(-1), lai: ngheLai, chay: chayDung, toi1: () => nhich(1), sau: cauSau, cham: () => tocDo(-.05), nhanh: () => tocDo(.05), nho: () => phong(1.25), to: () => phong(.8), boAB};
for (const k in bam) $('#' + k).onclick = () => bam[k]();
$('#lap').onchange = e => dat('lap', +e.target.value); $('#nghi').onchange = e => dat('nghi', +e.target.value);
for (const [o, k] of [['lapBai', 'lapBai'], ['dungCau', 'dungCau'], ['hienZh', 'zh'], ['hienVi', 'vi'], ['motCau', 'mot']]) $('#' + o).onchange = e => dat(k, e.target.checked);
let hen; for (const [o, so] of [['nhay', v => v.toFixed(2)], ['lang', v => v + ' ms']]) $('#' + o).oninput = e => { const v = +e.target.value; $('#' + o + 'V').textContent = so(v); luuVT(nay.id, {[o]: v}); clearTimeout(hen); hen = setTimeout(chiaLai, 200); };
$('#tim').oninput = veDs;
$('#tep').onchange = $('#thuMuc').onchange = async e => { const f = [...e.target.files]; const m = e.target.id === 'tep' ? mucThem : ''; mucThem = ''; await them(f, m); e.target.value = ''; };
$('#tep').parentNode.onclick = e => { if (e.target.id !== 'tep') mucThem = ''; };
$('#lThuMuc').hidden = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) them(e.dataTransfer.files); });

const goiY = () => $('#cacNhom').innerHTML = [...new Set([...MUC_SAN, ...cac.map(b => b.nhom)])].filter(Boolean).map(n => `<option value="${esc(n)}">`).join('');
$('#suaBai').onclick = () => { $('#oTen').value = nay.ten; $('#oNhom').value = nay.nhom; goiY(); $('#hopBai').returnValue = ''; $('#hopBai').showModal(); };
let xepMuc = [];                    // các bài đang chờ đặt tên mục
function hoiMuc(ds, ten) {
  xepMuc = ds; goiY(); $('#ttNhom').textContent = `${ds.length} bài sẽ nằm chung trong mục này.`; $('#oMuc').value = ten;
  $('#hopNhom').returnValue = ''; $('#hopNhom').showModal(); $('#oMuc').select();
}
$('#hopNhom').onclose = async () => {
  const n = $('#oMuc').value.trim(); if ($('#hopNhom').returnValue !== 'luu' || !n) return;
  xepMuc.forEach(b => b.nhom = n); ghi('tt-nghe-mo', [...new Set([...doc('tt-nghe-mo', []), n])]); xep(); veDs();
  try { await luuNhieu(xepMuc); toast(`Đã xếp ${xepMuc.length} bài vào mục ${n}.`); } catch { toast('Không lưu được tên mục.'); }
};
$('#hopBai').onclose = async () => {
  if ($('#hopBai').returnValue !== 'luu') return;
  nay.ten = $('#oTen').value.trim() || nay.ten; nay.nhom = $('#oNhom').value.trim(); $('#ten').textContent = nay.ten; xep(); veDs();
  try { await luuBai(nay); } catch { toast('Không lưu được.'); }
};
$('#xoaBai').onclick = async () => {
  if (!confirm(`Xóa bài "${nay.ten}" khỏi mọi máy? Tệp gốc bạn đã chọn không bị ảnh hưởng.`)) return;
  const b = nay; $('#hopBai').close('huy');
  try { await lam('readwrite', (k, t) => { t.delete(b.id); return k.delete(b.id); }); } catch { return toast('Không xóa được.'); }
  if (b.tren) { ghi('tt-nghe-xoa', [...doc('tt-nghe-xoa', []), b.id]); henDongBo(); }
  boBai(b); veDs();
};
function boBai(b) {                // gỡ bài khỏi danh sách, đóng trình phát nếu đang mở
  cac = cac.filter(x => x !== b); localStorage.removeItem('tt-nghe:' + b.id);
  if (nay !== b) return;
  luotTai++; db = null; $('#thanhDB').hidden = true; audio.pause(); nay = null; audio.removeAttribute('src'); $('#phat').hidden = true; location.hash = '';
}

/* ---------- Thư viện chung: tệp nằm trên máy chủ, mở app ở máy nào cũng thấy ---------- */
const MAY_CHU = location.hostname === 'localhost' ? 'http://localhost:8790' : 'https://nghe.desk.ap.vn';
let dangDB = false, dbLai = false, henDB;
async function goi(cach, duong, than) {
  let r;
  // gửi dồn dập thì nginx từ chối tạm (503, trình duyệt thấy như mất mạng): chờ rồi thử lại
  for (const cho of [1500, 4000, 0]) {
    r = await fetch(MAY_CHU + duong, {method: cach, body: than, cache: 'no-store'}).catch(() => null);
    if (r && r.status !== 503) break;
    if (cho) await new Promise(x => setTimeout(x, cho));
  }
  if (!r) throw new Error('không kết nối được máy chủ');
  if (r.ok) return r;
  const e = new Error((await r.json().catch(() => ({}))).loi || 'máy chủ báo lỗi ' + r.status); e.ma = r.status; throw e;
}
async function taiVe(b) {
  const du = new Blob([await (await goi('GET', '/tep/' + b.id)).arrayBuffer()], {type: b.loai || 'audio/mpeg'});
  if (cac.includes(b)) try { await lam('readwrite', (k, t) => { t.put(du, b.id); k.put({...b, thieu: undefined}); }); b.thieu = undefined; veDs(); } catch { toast('Máy hết chỗ lưu nên bài này chỉ nghe được khi có mạng.'); }
  return du;
}
const KHO_TRONG = 'kho chưa có bài nào';
const baoDB = s => $('#ttChung').textContent = s;
function henDongBo() { clearTimeout(henDB); henDB = setTimeout(dongBo, 800); }
async function dongBo() {
  if (dangDB) { dbLai = true; return; }
  dangDB = true; let hong = 0, loi = '';
  try {
    baoDB('đang đồng bộ…');
    for (const id of doc('tt-nghe-xoa', [])) { await goi('DELETE', '/bai/' + id); ghi('tt-nghe-xoa', doc('tt-nghe-xoa', []).filter(x => x !== id)); }
    const xa = (await (await goi('GET', '/ds')).json()).bai, cho = doc('tt-nghe-xoa', []), coXa = new Map(xa.map(b => [b.id, b]));
    const luu = [], bo = [];
    for (const x of xa) {
      const b = cac.find(y => y.id === x.id);
      if (x.xoa) { if (b) { bo.push(b.id); boBai(b); } continue; }
      if (cho.includes(x.id)) continue;
      if (b) {
        b.tren = 1; if (x.sua > (b.sua || 0)) { const chuMoi = b.chu !== x.chu; Object.assign(b, {ten: x.ten, nhom: x.nhom, chu: x.chu, sua: x.sua}); if (b === nay) { $('#ten').textContent = b.ten; if (chuMoi && !db) { txtRaw = chuCua(b); khopChu(); } } }
        luu.push(b); continue;
      }
      const cu = cac.find(y => !y.tren && !coXa.has(y.id) && y !== nay && y.goc === x.goc && y.co === x.co);   // máy này đã tự thêm cùng tệp: dùng chung bản ghi
      if (cu) {
        const f = await lam('readonly', (k, t) => t.get(cu.id)), m = {...x, tren: 1}; if (!m.chu && cu.chu) { m.chu = cu.chu; m.sua = Date.now(); }
        await lam('readwrite', (k, t) => { if (f) t.put(f, m.id); else m.thieu = 1; k.put(m); t.delete(cu.id); k.delete(cu.id); });
        cac.splice(cac.indexOf(cu), 1, m); continue;
      }
      const m = {...x, tren: 1, thieu: 1}; cac.push(m); luu.push(m);
    }
    await lam('readwrite', (k, t) => { luu.forEach(b => k.put(b)); bo.forEach(id => { k.delete(id); t.delete(id); }); });
    xep(); veDs(); if (!nay) di(false);
    const gui = cac.filter(b => !coXa.has(b.id) || (b.sua || 0) > (coXa.get(b.id).sua || 0));
    for (const [i, b] of gui.entries()) {
      baoDB(`đang đưa lên ${i + 1}/${gui.length}`);
      if (i) await new Promise(x => setTimeout(x, 200));   // mỗi bài tốn 4 yêu cầu, máy chủ cho 20 mỗi giây
      try {
        if (!cac.includes(b)) continue;
        if (!coXa.has(b.id)) {
          const f = await lam('readonly', (k, t) => t.get(b.id)); if (!f) throw new Error('mất tệp ' + b.ten);
          b.loai = f.type || 'audio/mpeg'; await goi('PUT', '/tep/' + b.id, f);
        }
        const sua = b.sua ||= Date.now();
        await goi('PUT', '/bai/' + b.id, JSON.stringify({ten: b.ten, goc: b.goc, nhom: b.nhom, chu: b.chu, loai: b.loai, sua}));
        b.tren = 1;
        if (cac.includes(b)) await lam('readwrite', k => k.put(b)); else await goi('DELETE', '/bai/' + b.id);   // vừa bị xóa trong lúc đưa lên
      } catch (e) { if (!e.ma || e.ma === 507) throw e; hong++; loi = e.message; }
    }
    baoDB(hong ? `${hong} bài chưa đưa lên được: ${loi}` : cac.length ? `đã đồng bộ ${cac.length} bài` : KHO_TRONG);
  } catch (e) {
    baoDB('chưa đồng bộ được: ' + (e.message || 'lỗi lưu trên máy'));
  }
  dangDB = false; if (dbLai) { dbLai = false; henDongBo(); }
}
$('#dbNgay').onclick = dongBo;
$('#taiHet').onclick = async () => {
  if (!cac.length) return baoDB(KHO_TRONG);
  const ds = cac.filter(b => b.thieu); $('#taiHet').disabled = true;
  try { for (const [i, b] of ds.entries()) { baoDB(`đang tải về ${i + 1}/${ds.length}`); if (b.thieu && cac.includes(b)) { await taiVe(b); if (b.thieu) throw new Error('máy hết chỗ lưu'); } } baoDB('đã có đủ bài trên máy này'); }
  catch (e) { baoDB('tải về bị dừng: ' + e.message); }
  $('#taiHet').disabled = false;
};
addEventListener('online', henDongBo);
document.addEventListener('visibilitychange', () => { if (!document.hidden) henDongBo(); });
/* Một lần trên mỗi máy: bài thêm trước khi có mục sẵn được chia theo thư mục và đợt tải, người dùng xem rồi lưu */
let dot = [];
async function hoiXep() {
  if (doc('tt-nghe-xep', 0) >= 2) return;
  const luc = b => parseInt(b.id.slice(0, 8), 36), cu = cac.filter(b => !MUC_SAN.includes(b.nhom)).sort((a, b) => luc(a) - luc(b));
  if (!cu.length) return ghi('tt-nghe-xep', 2);
  const laHsk3 = b => /(hsk|教程)[ ._-]*3/i.test(b.nhom + ' ' + b.goc), du4 = MUC_SAN.slice(0, 2).every(m => cac.some(b => b.nhom === m));
  // hai quyển HSK 4 đã xếp xong, chỉ còn một thư mục (hoặc tên ghi rõ HSK 3): đổi tên luôn, không hỏi
  if (cu.every(laHsk3) || (du4 && cu.every(b => b.nhom === cu[0].nhom && !/hsk[ ._-]*[1245-9]/i.test(b.nhom + ' ' + b.goc)))) {
    const cuTen = cu.map(b => b.nhom); cu.forEach(b => b.nhom = 'HSK 3'); xep(); veDs();
    try { await luuNhieu(cu); ghi('tt-nghe-xep', 2); toast(`Đã xếp ${cu.length} bài vào mục HSK 3.`); }
    catch { cu.forEach((b, i) => b.nhom = cuTen[i]); xep(); veDs(); toast('Không lưu được tên mục.'); }
    return;
  }
  dot = [];
  for (const b of cu) {
    const d = dot.filter(x => x.nhom === b.nhom).pop();
    if (d && luc(b) - d.cuoi < 120000) { d.ds.push(b); d.cuoi = luc(b); } else dot.push({nhom: b.nhom, ds: [b], dau: luc(b), cuoi: luc(b)});
  }
  const ba = !du4 && dot.length > 2, n4 = dot.length - (ba ? 1 : 0);   // từ ba đợt trở lên: đợt cuối là HSK 3
  let cat = n4, xa = -1;
  for (let i = 1; i < n4; i++) if (dot[i].dau - dot[i - 1].cuoi > xa) { xa = dot[i].dau - dot[i - 1].cuoi; cat = i; }
  const so = n => { const t = n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(); return /(quyen|tap|book|vol|q)[ ._-]*2|下/.test(t) ? 1 : /(quyen|tap|book|vol|q)[ ._-]*1|上/.test(t) ? 0 : null; };
  $('#cacDot').innerHTML = dot.map((d, i) => {
    d.ds.sort((a, b) => soSanh(a.ten, b.ten)); const k = d.ds.every(laHsk3) || du4 ? 2 : so(d.nhom) ?? (i >= n4 ? 2 : i >= cat ? 1 : 0), h = new Date(d.dau);
    return `<label><span><b>${d.nhom ? esc(d.nhom) + ', ' : ''}${d.ds.length} bài</b><small>${esc(d.ds[0].ten)}${d.ds.length > 1 ? ' đến ' + esc(d.ds.at(-1).ten) : ''}, thêm lúc ${h.getHours()}:${String(h.getMinutes()).padStart(2, '0')}</small></span><select>${MUC_SAN.map((m, j) => `<option ${j === k ? 'selected' : ''}>${m}</option>`).join('')}<option value="">Giữ nguyên</option></select></label>`;
  }).join('');
  $('#hopXep').returnValue = ''; $('#hopXep').showModal();
}
$('#hopXep').onclose = async () => {
  if ($('#hopXep').returnValue !== 'luu') return;
  const doi = [];
  $$('#cacDot select').forEach((o, i) => { if (o.value) dot[i].ds.forEach(b => { b.nhom = o.value; doi.push(b); }); });
  xep(); veDs();
  try { await luuNhieu(doi); ghi('tt-nghe-xep', 2); toast(`Đã xếp ${doi.length} bài.`); } catch { toast('Không lưu được tên mục.'); }
};
const doiBai = d => { let i = cac.indexOf(nay) + d; while (cac[i] && !coPhan(cac[i])) i += d; const b = cac[i]; if (b) location.hash = b.id; };

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !nay || $('dialog[open]') || e.target.matches('input:not([type=checkbox]),textarea,select')) return;
  if (db) { const f = {Enter: () => danhDau(false), Backspace: luiDB, Escape: dungDB}[e.key]; if (f) { e.preventDefault(); return f(); } }
  if ((e.key === ' ' || e.key === 'Enter') && e.target.closest('button,a,summary,input')) return;
  const f = {' ': chayDung, ArrowDown: ngheLai, r: ngheLai, ArrowLeft: () => e.shiftKey ? nhich(-1) : cauTruoc(), ArrowRight: () => e.shiftKey ? nhich(1) : cauSau(), '[': () => tocDo(-.05), ']': () => tocDo(.05),
    l: () => dat('lap', S.lap ? 0 : 1), a: () => dat('lapBai', !S.lapBai), p: () => dat('dungCau', !S.dungCau), t: () => dat('zh', !S.zh), v: () => dat('vi', !S.vi), '+': () => phong(.8), '=': () => phong(.8), '-': () => phong(1.25), Escape: boAB, n: () => doiBai(1), b: () => doiBai(-1)}[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (f) { e.preventDefault(); f(); }
});
if ('mediaSession' in navigator) for (const [k, f] of [['play', phat], ['pause', () => audio.pause()], ['previoustrack', cauTruoc], ['nexttrack', cauSau]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}
addEventListener('pagehide', luuCho); document.addEventListener('visibilitychange', () => { if (document.hidden) luuCho(); else can = true; });

/* ---------- Chạy ---------- */
function di(tuPhat) {
  const b = cac.find(x => x.id === location.hash.slice(1));
  document.body.classList.toggle('mo', !!b);
  if (b && b !== nay) moBai(b, tuPhat);
  if (b) scrollTo(0, 0); can = true;
}
addEventListener('hashchange', () => di(true));
veNut(); vePhan();
(async () => {
  try { cac = await lam('readonly', k => k.getAll()); } catch { toast('Trình duyệt chặn bộ nhớ nên không lưu được bài nghe. Hãy tắt chế độ ẩn danh.'); }
  xep(); veDs();
  if (!location.hash && !diDong.matches) { const c = cac.find(b => b.id === doc('tt-nghe-cuoi', '')); if (c) history.replaceState(null, '', '#' + c.id); }
  localStorage.removeItem('tt-nghe-ma');   // bản trước cần mã
  di(false); hoiXep(); dongBo();
})();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
