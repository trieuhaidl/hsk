'use strict';
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('tt-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('tt-' + k, JSON.stringify(v)); return true; } catch { toast('Không lưu được: bộ nhớ trình duyệt bị chặn hoặc đã đầy.'); return false; } };
let toastT;
function toast(s) { $('#toast').textContent = s; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').textContent = '', 5000); }

/* ---------- Dữ liệu ---------- */
const DAU = /^[\p{P}\p{S}]+$/u;
const LOAI = {tu: 'Từ', cum: 'Cụm từ', cau: 'Câu'};
const PHAN = {tu: ['Từ vựng', ['tu', 'cum']], khoa: ['Bài khóa', ['cau']]};   // hai nhóm học riêng, không xáo chung
function tachTu(s) {               // các từ của một câu, bỏ dấu câu
  let t = s.trim().split(/\s+/);
  if (t.length === 1) t = window.Intl?.Segmenter ? [...new Intl.Segmenter('zh', {granularity: 'word'}).segment(s)].map(x => x.segment) : [...s];
  return t.map(x => x.replace(/[\p{P}\p{S}\s]/gu, '')).filter(Boolean);
}
function docDong(text, loai) {
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/[|\t｜]/).map(x => x.trim());
    const [z, y, v] = p.length === 2 ? [p[0], '', p[1]] : p;
    return z && v ? {zh: z.replace(/\s+/g, ''), goc: z, py: y, vi: v, loai} : {loi: l};
  });
}
const doc = b => Object.keys(LOAI).flatMap(k => docDong(b[k] || '', k)).filter(x => !x.loi);
let cuaToi = load('bai', []);
const tatCa = () => [...cuaToi, ...BAI_CO_SAN];
let nho = load('nho', {});         // nho[bài][chữ] = 1 đã nhớ, 0 chưa nhớ
/* Hay quên: quen[bài][chữ] = {q: số lần quên, d: số lần nhớ ngay liên tiếp, h: 1 nếu đang ở danh sách Hay quên} */
let quen = load('quen', {});
const SO_QUEN = 3, SO_NHO = 3;     // quên 3 lần thì vào danh sách, nhớ ngay 3 lần liên tiếp thì ra
const khoaThe = (x, b) => (x.bai || [b.id]).map(id => [id, x.chu?.[id] || x.zh]);
const chuaThuoc = (x, b) => khoaThe(x, b).some(([id, z]) => nho[id]?.[z] === 0);
const hayQuen = (x, b) => khoaThe(x, b).some(([id, z]) => quen[id]?.[z]?.h);
function cham(x, b, nhoDuoc) {     // chấm một lần nhớ hoặc quên
  const cu = hayQuen(x, b);
  for (const [id, z] of khoaThe(x, b)) {
    (nho[id] ??= {})[z] = nhoDuoc ? 1 : 0;
    const o = quen[id]?.[z];
    if (!nhoDuoc) { const r = (quen[id] ??= {})[z] = {q: (o?.q || 0) + 1, d: 0}; if (o?.h || r.q >= SO_QUEN) r.h = 1; }
    else if (o && ++o.d >= SO_NHO) delete quen[id][z];
  }
  save('nho', nho); save('quen', quen);
  const moi = hayQuen(x, b); if (moi !== cu) toast(moi ? `Đã đưa "${x.zh}" vào danh sách Hay quên.` : `Bạn đã nhớ "${x.zh}", chữ này ra khỏi danh sách Hay quên.`);
}
function boDau(x, b) {             // bỏ dấu chưa thuộc vừa bấm, trả lại một lần quên
  for (const [id, z] of khoaThe(x, b)) {
    if (nho[id]) delete nho[id][z];
    const o = quen[id]?.[z]; if (o && --o.q < SO_QUEN) delete o.h; if (o && o.q < 1) delete quen[id][z];
  }
  save('nho', nho); save('quen', quen);
}
/* Nghe chưa rõ: ngheLo[bài][chữ] = 1, tách khỏi Chưa thuộc vì nhìn thì nhớ nhưng nghe có thể không ra */
let ngheLo = load('nghelo', {});
const ngheChuaRo = (x, b) => khoaThe(x, b).some(([id, z]) => ngheLo[id]?.[z]);
function dauNghe(x, b, on) {
  for (const [id, z] of khoaThe(x, b)) if (on) (ngheLo[id] ??= {})[z] = 1; else if (ngheLo[id]) delete ngheLo[id][z];
  save('nghelo', ngheLo);
}
const cd = {mat: 'zh', phan: 'tu', py: false, loai: 'all', ghep: 'zh', ...load('caidat', {})};
const datCD = (k, v) => { cd[k] = v; save('caidat', cd); };
if (!Object.hasOwn(PHAN, cd.phan)) cd.phan = 'tu';
const docPhan = (b, p = cd.phan) => doc(b).filter(x => PHAN[p][1].includes(x.loai));
const nutPhan = dem => `<nav class="phan" aria-label="Nhóm học">${Object.entries(PHAN).map(([k, [t]]) => `<button data-p="${k}" aria-pressed="${k === cd.phan}">${t}${dem ? ` <small>${dem(k)}</small>` : ''}</button>`).join('')}</nav>`;
function noiPhan(ve) {
  $$('.phan button').forEach(n => n.onclick = () => {
    datCD('phan', n.dataset.p); phim = null; synth?.cancel(); const y = scrollY; ve(); scrollTo(0, y);
    $('.phan [aria-pressed=true]').focus({preventScroll: true});
  });
}

/* Xáo kiểu Sattolo: từ 2 phần tử trở lên, không phần tử nào đứng yên chỗ cũ */
function xao(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- Đọc thành tiếng ---------- */
const synth = window.speechSynthesis;
synth?.getVoices();
function noi(t) {
  if (!synth) return toast('Trình duyệt này không đọc được thành tiếng.');
  const vs = synth.getVoices(), v = vs.find(x => /^zh[-_]CN/i.test(x.lang)) || vs.find(x => /^(zh|cmn)/i.test(x.lang));
  if (vs.length && !v) return toast('Máy này chưa có giọng đọc tiếng Trung. Hãy cài thêm giọng đọc trong cài đặt của máy.');
  synth.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = .85; if (v) u.voice = v;
  synth.speak(u);
}
const LOA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';

const DAU_TRANG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4.5L6 20z"/></svg>';

/* ---------- Thẻ ---------- */
const matThe = () => cd.mat === 'lan' ? (Math.random() < .5 ? 'zh' : 'vi') : cd.mat;
function the(x, truoc, id, danh) {   // danh: true/false thì có nút đánh dấu chưa thuộc
  const mat = (m, hoi) => {
    const py = x.py && (!hoi || (m === 'zh' && cd.py)) ? `<span class="py">${esc(x.py)}</span>` : '';
    return m === 'zh' ? `<span class="face"><span class="zh${x.zh.length > 4 ? ' lon' : ''}" lang="zh-CN">${esc(x.zh)}</span>${py}</span>`
                      : `<span class="face vi"><span class="nghia">${esc(x.vi)}</span>${py}</span>`;
  };
  return `<div class="card" data-i="${id}"><button class="flip">${mat(truoc, true)}${mat(truoc === 'zh' ? 'vi' : 'zh', false)}</button>${danh === undefined ? '' : `<button class="danh" aria-label="Chưa thuộc" aria-pressed="${danh}">${DAU_TRANG}</button>`}<button class="say" aria-label="Nghe đọc">${LOA}</button></div>`;
}
function theNghe(x, id, danh) {    // mặt trước chỉ có loa, mặt sau có cả chữ Trung, pinyin và nghĩa
  return `<div class="card tai" data-i="${id}"><button class="flip"><span class="face">${LOA}<small>Bấm để nghe</small></span><span class="face vi"><span class="zh${x.zh.length > 4 ? ' lon' : ''}" lang="zh-CN">${esc(x.zh)}</span>${x.py ? `<span class="py">${esc(x.py)}</span>` : ''}<span class="nghia">${esc(x.vi)}</span></span></button><button class="danh" aria-label="Nghe chưa rõ" aria-pressed="${danh}">${DAU_TRANG}</button><button class="lat">Lật</button></div>`;
}
function lat(f, on = !f.classList.contains('on')) {
  f.classList.toggle('on', on);
  [...f.children].forEach((m, i) => m.setAttribute('aria-hidden', (i === 1) !== on));
}
const chonMat = () => `<label>Mặt trước <select id="mat"><option value="zh">Tiếng Trung</option><option value="vi">Tiếng Việt</option><option value="lan">Lẫn lộn</option></select></label>
<label><input type="checkbox" id="py"> Hiện pinyin ở mặt trước</label>`;
const chonLoai = ds => ds.tron || new Set(ds.map(x => x.loai)).size < 2 ? '' : `<label>Học <select id="loai"><option value="all">Tất cả (${ds.length})</option>${Object.keys(LOAI).filter(k => ds.some(x => x.loai === k)).map(k => `<option value="${k}">${LOAI[k]} (${ds.filter(x => x.loai === k).length})</option>`).join('')}</select></label>`;
function noiChon(ve) {
  for (const k of ['mat', 'loai', 'ghep']) { const e = $('#' + k); if (!e) continue; e.value = cd[k]; if (!e.value) e.value = 'all'; e.onchange = () => { datCD(k, e.value); ve(); }; }
  const p = $('#py'); if (p) { p.checked = cd.py; p.onchange = () => { datCD('py', p.checked); ve(); }; }
}
const loc = ds => { if (ds.tron) return ds; const r = ds.filter(x => x.loai === cd.loai); return r.length ? r : ds; };

/* ---------- Các cách học ---------- */
let phim = null;                   // xử lý bàn phím của màn hiện tại

function manThe(box, ds, b, nghe) {   // nghe: thẻ loa, bấm thẻ để nghe, bấm nút Lật để xem đáp án
  let tt;
  box.innerHTML = `<div class="row bar">${chonLoai(ds)}${nghe ? '' : chonMat()}</div>
  <div class="row bar"><button class="pri" id="xao">Xáo trộn</button><button id="goc">Về thứ tự bài</button><button id="lat">Lật hết</button></div><p><small>${nghe ? 'Bấm loa để nghe, bấm Lật để xem đáp án. Nghe không ra thì bấm dấu trang để lưu vào danh sách Nghe chưa rõ, nghe ra rồi thì bấm lại để bỏ dấu.' : 'Chữ nào chưa thuộc, bấm dấu trang ở góc trái thẻ để lưu vào danh sách Chưa thuộc, thuộc rồi thì bấm lại để bỏ dấu.'}</small></p><div class="grid"></div>`;
  const g = $('.grid', box);
  const nhan = () => {
    $('#lat').textContent = $$('.flip', g).every(f => f.classList.contains('on')) ? 'Úp hết' : 'Lật hết';
    $$('.lat', g).forEach(n => n.textContent = $('.flip', n.parentNode).classList.contains('on') ? 'Úp' : 'Lật');
  };
  const ve = () => {
    g.classList.toggle('dai', tt.every(x => x.loai === 'cau'));
    g.innerHTML = tt.map((x, i) => nghe ? theNghe(x, i, ngheChuaRo(x, b)) : the(x, matThe(), i, chuaThuoc(x, b))).join('');
    $$('.flip', g).forEach(f => lat(f, false)); nhan();
  };
  const doi = moi => {             // vẽ lại rồi cho thẻ trượt từ chỗ cũ tới chỗ mới
    const cu = new Map($$('.card', g).map(c => [tt[c.dataset.i], c.getBoundingClientRect()]));
    tt = moi; ve();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    $$('.card', g).forEach(c => { const a = cu.get(tt[c.dataset.i]), b = c.getBoundingClientRect();
      if (a) c.animate([{transform: `translate(${a.left - b.left}px,${a.top - b.top}px)`}, {transform: 'none'}], {duration: 450, easing: 'ease-in-out'}); });
  };
  const dau = () => { tt = xao(loc(ds)); ve(); };
  noiChon(dau); dau();
  $('#xao').onclick = () => doi(xao(tt));
  $('#goc').onclick = () => doi(loc(ds));
  $('#lat').onclick = () => { const on = $('#lat').textContent === 'Lật hết'; $$('.flip', g).forEach(f => lat(f, on)); nhan(); };
  g.onclick = e => {
    const c = e.target.closest('.card'); if (!c) return;
    const x = tt[c.dataset.i], d = e.target.closest('.danh');
    if (d) { const on = d.getAttribute('aria-pressed') !== 'true'; nghe ? dauNghe(x, b, on) : on ? cham(x, b, false) : boDau(x, b); d.setAttribute('aria-pressed', on); }
    else if (e.target.closest('.say') || (nghe && !e.target.closest('.lat'))) { if (!nghe || e.target.closest('.flip')) noi(x.zh); } else { lat($('.flip', c)); nhan(); }
  };
}

function manTungThe(box, ds, b) {
  let hang, tong, daQuen;
  box.innerHTML = `<div class="row bar">${chonLoai(ds)}${chonMat()}</div><div id="cho"></div>`;
  const cho = $('#cho');
  const batDau = d => { hang = xao(d); tong = d.length; daQuen = new Set(); ve(); };
  const ve = () => {
    phim = null;
    if (!hang.length) {
      cho.innerHTML = `<div class="one"><h2>Xong ${tong} thẻ</h2><p>${daQuen.size ? `Nhớ ngay ${tong - daQuen.size} thẻ. Còn ${daQuen.size} thẻ từng quên, đã lưu vào danh sách Chưa thuộc.` : 'Bạn nhớ tất cả ngay lần đầu.'}</p>
      <div class="row">${daQuen.size ? '<button class="pri" id="onquen">Ôn thẻ từng quên</button>' : ''}<button id="lai">Xáo lại từ đầu</button></div></div>`;
      if (daQuen.size) $('#onquen').onclick = () => batDau([...daQuen]);
      $('#lai').onclick = () => batDau(loc(ds));
      return;
    }
    const x = hang[0];
    cho.innerHTML = `<div class="one ${x.loai === 'cau' ? 'cau' : ''}"><small>Còn ${hang.length} thẻ</small><progress max="${tong}" value="${tong - hang.length}" aria-label="Tiến độ"></progress><br>
    ${the(x, matThe(), 0)}<div class="two"><button id="chua">Chưa nhớ</button><button class="pri" id="roi">Đã nhớ</button><button id="sau" ${hang.length < 2 ? 'disabled' : ''}>Tiếp theo</button></div><p><small>Chạm thẻ để lật. Trên máy tính: phím cách để lật, ← chưa nhớ, → đã nhớ. "Tiếp theo" chuyển thẻ này xuống cuối, không chấm nhớ hay quên.</small></p></div>`;
    const f = $('.flip', cho); lat(f, false);
    f.onclick = () => lat(f);
    $('.say', cho).onclick = () => noi(x.zh);
    const tl = ok => {
      hang.shift();
      if (ok) { if (!daQuen.has(x)) cham(x, b, true); }
      else { daQuen.add(x); cham(x, b, false); hang.splice(Math.min(hang.length, 3 + Math.floor(Math.random() * 3)), 0, x); }
      ve();
    };
    $('#sau').onclick = () => { hang.push(hang.shift()); ve(); };
    $('#roi').onclick = () => tl(true); $('#chua').onclick = () => tl(false);
    phim = e => {
      if (e.key === ' ') { e.preventDefault(); lat(f); }
      else if (e.key === 'ArrowRight') tl(true); else if (e.key === 'ArrowLeft') tl(false);
    };
  };
  const dau = () => batDau(loc(ds));
  noiChon(dau); dau();
}

function manNoi(box, ds) {
  let con, trai, phai, xong, chon;
  box.innerHTML = `<div class="row bar">${chonLoai(ds)}</div><div class="row bar"><button id="xt">Xáo tiếng Trung</button><button id="xv">Xáo tiếng Việt</button></div><div id="cho"></div>`;
  const cho = $('#cho');
  const luot = () => { const n = con.splice(0, con.length === 7 ? 4 : 6); trai = n; phai = xao(n); xong = {zh: new Set(), vi: new Set()}; chon = null; ve(); };
  const cot = (d, m) => `<div class="col">${d.map((x, i) => `<button class="it ${xong[m].has(x) ? 'xong' : ''}" data-m="${m}" data-i="${i}" ${m === 'zh' ? 'lang="zh-CN"' : ''} aria-pressed="${!!chon && chon.m === m && chon.x === x}">${esc(x[m])}</button>`).join('')}</div>`;
  const ve = () => {
    const het = xong.zh.size === trai.length;
    $('#xt').disabled = $('#xv').disabled = het;
    cho.innerHTML = het ? `<h2>Đã nối đúng hết ${trai.length} cặp</h2><div class="row"><button class="pri" id="tiep">${con.length ? `Tiếp tục (còn ${con.length} mục)` : 'Xáo lại từ đầu'}</button></div>`
      : `<small>Chọn một ô tiếng Trung và ô nghĩa của nó.</small><div class="two">${cot(trai, 'zh')}${cot(phai, 'vi')}</div>`;
    if (het) $('#tiep').onclick = () => con.length ? luot() : dau();
  };
  cho.onclick = e => {
    const n = e.target.closest('.it'); if (!n) return;
    const m = n.dataset.m, x = (m === 'zh' ? trai : phai)[n.dataset.i];
    if (m === 'zh') noi2(x.zh);
    if (!chon || chon.m === m) { chon = chon?.x === x ? null : {m, x}; return ve(); }
    if (chon.x.vi === x.vi || chon.x.zh === x.zh) { xong[m].add(x); xong[chon.m].add(chon.x); chon = null; return ve(); }
    chon = null; const cu = $('.it[aria-pressed=true]', cho); ve();
    [n, cu].forEach(o => { const y = $(`.it[data-m="${o.dataset.m}"][data-i="${o.dataset.i}"]`, cho); y.classList.add('sai'); setTimeout(() => y.classList.remove('sai'), 700); });
  };
  const noi2 = t => { if (synth?.getVoices().some(v => /^(zh|cmn)/i.test(v.lang))) noi(t); };
  $('#xt').onclick = () => { trai = xao(trai); ve(); };
  $('#xv').onclick = () => { phai = xao(phai); ve(); };
  const dau = () => { con = xao(loc(ds)); luot(); };
  noiChon(dau); dau();
}

function manGhep(box, ds) {
  const tu = x => cd.ghep === 'zh' ? tachTu(x.goc) : x.vi.split(/\s+/).map(w => w.replace(/[\p{P}\p{S}]/gu, '').toLowerCase()).filter(Boolean);
  let hang, x, dung, manh, dat;
  box.innerHTML = `<div class="row bar"><label>Ghép <select id="ghep"><option value="zh">Câu tiếng Trung</option><option value="vi">Câu tiếng Việt</option></select></label></div><div id="cho"></div>`;
  const cho = $('#cho');
  const tiep = () => {
    if (!hang.length) return dau();
    x = hang.shift(); dung = tu(x); dat = [];
    let t = dung.map((w, i) => i);
    for (let k = 0; k < 20; k++) { t = xao(t); if (t.map(i => dung[i]).join(' ') !== dung.join(' ')) break; }
    manh = t; ve();
  };
  const ve = () => {
    const L = cd.ghep === 'zh' ? 'lang="zh-CN"' : '', nut = i => `<button data-i="${i}" ${L}>${esc(dung[i])}</button>`;
    const du = dat.length === dung.length, ok = du && dat.map(i => dung[i]).join('') === dung.join('');
    cho.innerHTML = `<small>${cd.ghep === 'zh' ? 'Chạm các từ theo đúng thứ tự để thành câu có nghĩa:' : 'Chạm các tiếng theo đúng thứ tự để dịch câu:'}</small>
    <p class="de" ${cd.ghep === 'zh' ? '' : 'lang="zh-CN"'}>${esc(cd.ghep === 'zh' ? x.vi : x.zh)}</p>
    <div class="o" aria-label="Câu của bạn">${dat.map(nut).join('')}</div><div class="o" aria-label="Các từ còn lại">${manh.filter(i => !dat.includes(i)).map(nut).join('')}</div>
    <div class="kq" role="status">${!du ? '' : `<b class="${ok ? '' : 'no'}">${ok ? 'Đúng rồi' : 'Chưa giống câu mẫu. Chạm vào từ để gỡ ra, hoặc xem câu mẫu:'}</b>${ok ? mau() : '<br><button id="xem">Xem câu mẫu</button>'}`}</div>
    <div class="row"><button id="xl">Xáo lại</button><button id="nghe">Nghe đọc</button><button id="tiep" class="${ok ? 'pri' : ''}">${hang.length ? 'Câu tiếp' : 'Làm lại từ đầu'}</button></div>`;
    $('#tiep').onclick = tiep;
    $('#nghe').onclick = () => noi(x.zh);
    $('#xl').onclick = () => { manh = xao(manh); dat = []; ve(); };
    if ($('#xem')) $('#xem').onclick = () => $('#xem').outerHTML = mau();
  };
  const mau = () => `<div class="zh" lang="zh-CN">${esc(x.zh)}</div><div class="py">${esc(x.py)}</div><div>${esc(x.vi)}</div>`;
  cho.onclick = e => {
    const n = e.target.closest('.o button'); if (!n) return;
    const i = +n.dataset.i; dat = dat.includes(i) ? dat.filter(k => k !== i) : [...dat, i]; ve();
  };
  const dau = () => {
    hang = xao(ds.filter(y => y.loai !== 'tu' && tu(y).length > 1).sort((a, b) => (a.loai === 'cau') - (b.loai === 'cau')));
    if (hang.length) tiep(); else cho.innerHTML = `<p>Nhóm ${PHAN[cd.phan][0]} của bài này chưa có ${cd.phan === 'tu' ? 'cụm từ' : 'câu'} nào đủ hai từ để ghép.</p>`;
  };
  noiChon(dau); dau();
}
const MAN = {the: ['Lật thẻ', manThe], tung: ['Từng thẻ', manTungThe], nghe: ['Nghe', (box, ds, b) => manThe(box, ds, b, true)], noi: ['Nối cặp', manNoi], ghep: ['Ghép câu', manGhep]};

/* ---------- Các trang ---------- */
const ON = {
  chua: ['Chưa thuộc', chuaThuoc, 'Các chữ bạn đã đánh dấu hoặc bấm "Chưa nhớ". Học bằng Từng thẻ, bấm "Đã nhớ" thì chữ đó ra khỏi danh sách.', 'Chưa có chữ nào ở đây. Khi lật thẻ, bấm dấu trang ở góc trái thẻ chưa thuộc.'],
  quen: ['Hay quên', hayQuen, `Các chữ bạn đã quên từ ${SO_QUEN} lần. Học bằng Từng thẻ, nhớ ngay ${SO_NHO} lượt liên tiếp thì chữ đó ra khỏi danh sách.`, `Chưa có chữ nào ở đây. Chữ nào quên từ ${SO_QUEN} lần sẽ tự vào danh sách này.`],
  nghe: ['Nghe chưa rõ', ngheChuaRo, 'Các từ, các câu bạn nghe chưa ra. Nghe ra rồi thì bấm lại dấu trang để bỏ khỏi danh sách.', 'Chưa có mục nào ở đây. Mở một bài, chọn Nghe, mục nào nghe không ra thì bấm dấu trang ở góc trái thẻ.'],
};
function trangChu() {
  luot = {};
  const moi = gop(tatCa());
  const cap = [...new Set(BAI_CO_SAN.map(b => b.nhom))], chon = cap.includes(cd.cap) ? cd.cap : cap[0];
  const o = b => {
    const ds = docPhan(b), n = ds.filter(x => nho[b.id]?.[x.zh] === 1).length, dau = docPhan(b, 'tu')[0] || ds[0];
    return `<li><a href="#/bai/${b.id}"><span class="big" lang="zh-CN">${esc([...(dau?.zh || '')].slice(0, 2).join(''))}</span><span><b>${esc(b.ten)}</b><small>${ds.length ? `Đã nhớ ${n}/${ds.length} ${cd.phan === 'tu' ? 'từ, cụm từ' : 'câu'}` : `Chưa có ${PHAN[cd.phan][0].toLowerCase()}`}</small><progress max="${ds.length || 1}" value="${n}" aria-label="Đã nhớ"></progress></span></a></li>`;
  };
  app.innerHTML = `<h1>Chọn bài học</h1><p>Mỗi lần mở bài, thẻ được xáo sang thứ tự khác, để bạn nhớ chữ và nghĩa chứ không nhớ vị trí.</p>
  <div class="row"><a class="btn pri" href="#/chon">Trộn nhiều bài</a><a class="btn" href="nghe.html">Luyện nghe</a></div>
  <h2>Bạn muốn học gì?</h2>${nutPhan()}
  <div class="row onlai">${Object.entries(ON).map(([k, [t, f]]) => `<a class="btn" href="#/on/${k}">${t} (${moi.filter(x => f(x)).length})</a>`).join('')}</div>
  <h2>Bài của tôi</h2>${cuaToi.length ? `<ul class="lessons">${cuaToi.map(o).join('')}</ul>` : '<p>Chưa có bài nào. Bạn có thể nhập từ vựng từ giáo trình đang học.</p>'}
  <div class="row"><a class="btn pri" href="#/soan/moi">Thêm bài</a><button id="xuat">Sao lưu</button><button id="nhap">Khôi phục</button><input type="file" id="tep" accept=".json,application/json" hidden></div>
  <h2 id="co-san">Bài có sẵn</h2><nav class="cap" aria-label="Cấp độ">${cap.map(c => `<button aria-pressed="${c === chon}">${c}</button>`).join('')}</nav>
  <ul class="lessons">${BAI_CO_SAN.filter(b => b.nhom === chon).map(o).join('')}</ul>`;
  for (const n of document.querySelectorAll('.cap button')) n.onclick = () => {
    datCD('cap', n.textContent); const y = scrollY; trangChu(); scrollTo(0, y);
    $('.cap [aria-pressed=true]').focus({preventScroll: true});
  };
  noiPhan(trangChu);
  $('#xuat').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({bai: cuaToi, nho, quen, ngheLo}, null, 1)], {type: 'application/json'}));
    a.download = 'tu-vung-tieng-trung.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  $('#nhap').onclick = () => $('#tep').click();
  $('#tep').onchange = async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text()), S = v => typeof v === 'string' ? v : '';
      if (!Array.isArray(d.bai)) throw 0;
      const moi = d.bai.filter(b => b && /^toi-[a-z0-9]+$/.test(b.id) && S(b.ten)).map(b => ({id: b.id, ten: b.ten, tu: S(b.tu), cum: S(b.cum), cau: S(b.cau)}));
      const trung = moi.filter(b => cuaToi.some(c => c.id === b.id)).length;
      if (trung && !confirm(`${trung} bài đã có trên máy này sẽ được thay bằng bản trong tệp. Tiếp tục?`)) return;
      cuaToi = [...moi, ...cuaToi.filter(c => !moi.some(b => b.id === c.id))];
      for (const id of tatCa().map(b => b.id)) if (d.nho?.[id] && typeof d.nho[id] === 'object') nho[id] = {...nho[id], ...d.nho[id]};
      for (const id of tatCa().map(b => b.id)) for (const [z, o] of Object.entries(d.quen?.[id] || {})) if (o && o.q > 0) (quen[id] ??= {})[z] = {q: +o.q, d: +o.d || 0, ...(o.h ? {h: 1} : {})};
      for (const id of tatCa().map(b => b.id)) for (const [z, v] of Object.entries(d.ngheLo?.[id] || {})) if (v) (ngheLo[id] ??= {})[z] = 1;
      if (save('nghelo', ngheLo) && save('bai', cuaToi) && save('nho', nho) && save('quen', quen)) toast(`Đã khôi phục ${moi.length} bài.`);
      trangChu();
    } catch { toast('Tệp này không phải bản sao lưu của ứng dụng.'); }
  };
}

function trangBai(b, man) {
  const ds = docPhan(b), rieng = cuaToi.includes(b), cac = tatCa(), ke = cac[cac.indexOf(b) + 1];
  app.innerHTML = `<a class="back" href="#/">← Tất cả bài${b.nhom ? ' · ' + b.nhom : ''}</a><div class="row" style="justify-content:space-between"><h1>${esc(b.ten)}</h1>${rieng ? `<a class="btn" href="#/soan/${b.id}">Sửa bài</a>` : ''}</div>
  ${nutPhan(k => docPhan(b, k).length)}<nav aria-label="Cách học">${Object.entries(MAN).map(([k, [t]]) => `<a href="#/bai/${b.id}/${k}" ${k === man ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div id="man"></div>${ke ? `<p class="ke"><a class="btn" href="#/bai/${ke.id}/${man}">Bài tiếp theo: ${ke.nhom && ke.nhom !== b.nhom ? ke.nhom + ', ' : ''}${esc(ke.ten)}</a></p>` : ''}`;
  noiPhan(() => trangBai(b, man));
  if (ds.length) MAN[man][1]($('#man'), ds, b); else $('#man').innerHTML = `<p>Bài này chưa có ${PHAN[cd.phan][0].toLowerCase()}.${rieng ? ' Bấm Sửa bài để thêm.' : ''}</p>`;
}

/* ---------- Trộn nhiều bài ---------- */
const baiTron = () => tatCa().filter(b => cd.tron?.includes(b.id));
const tachNghia = s => s.split(/[,;](?![^(]*\))/).map(v => v.trim()).filter(Boolean);
function gop(cac, p) {             // chữ có ở nhiều bài chỉ thành một thẻ; x.bai là các bài gốc để chấm nhớ
  const m = new Map();
  for (const b of cac) for (const x of docPhan(b, p)) {
    const k = x.zh.replace(/[\p{P}\p{S}]/gu, ''), pa = x.py.toLowerCase().replace(/[^\p{L}]/gu, '');
    const ds = m.get(k) || m.set(k, []).get(k), cu = ds.find(y => !pa || !y.pa || y.pa === pa);
    if (!cu) { ds.push({...x, pa, bai: [b.id], chu: {[b.id]: x.zh}}); continue; }
    if (!cu.chu[b.id]) { cu.bai.push(b.id); cu.chu[b.id] = x.zh; }
    if (!cu.py) { cu.py = x.py; cu.pa = pa; }
    if (cu.loai === 'tu' && x.loai === 'tu') for (const v of tachNghia(x.vi)) if (!cu.vi.toLowerCase().includes(v.toLowerCase())) cu.vi += '; ' + v;
  }
  return [...m.values()].flat();
}
const daGap = new Map();           // số lần mỗi chữ đã ra trong phiên này
let luot = {};                     // lượt thẻ đang học, giữ nguyên khi đổi cách học
function layThe(ds, n) {           // ưu tiên chữ chưa nhớ, rồi chữ ít gặp, còn lại ngẫu nhiên
  const diem = x => { const d = x.bai.map(id => nho[id]?.[x.chu[id]]); return (d.includes(1) && !d.includes(0) ? 1e6 : 0) + (daGap.get(x.zh) || 0) + Math.random(); };
  const r = new Set(ds.map(x => [diem(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]));
  r.forEach(x => daGap.set(x.zh, (daGap.get(x.zh) || 0) + 1));
  return ds.filter(x => r.has(x));
}
function trangChon() {
  const nhom = [...new Set(tatCa().map(b => b.nhom))], cua = n => tatCa().filter(b => b.nhom === n);
  const chon = new Set(baiTron().map(b => b.id));
  luot = {};
  app.innerHTML = `<a class="back" href="#/">← Tất cả bài</a><h1>Trộn nhiều bài</h1><p>Đánh dấu các bài muốn học chung. Có thể chọn bài ở nhiều cấp, học thêm bài nào thì thêm dần bài đó.</p>${nutPhan()}
  <div class="row"><button id="tatca"></button><button id="ke">Thêm bài kế tiếp</button></div>
  ${nhom.map((n, i) => `<details class="nhom" data-i="${i}" ${cua(n).some(b => chon.has(b.id)) || (!chon.size && n === (cd.cap || 'HSK 1')) ? 'open' : ''}><summary><b>${n || 'Bài của tôi'}</b> <small></small></summary>
  <button class="ca"></button><div class="ds">${cua(n).map(b => `<label><input type="checkbox" value="${b.id}" ${chon.has(b.id) ? 'checked' : ''}><span>${esc(b.ten)}</span></label>`).join('')}</div></details>`).join('')}
  <div class="chot"><span role="status"></span><button id="bo">Bỏ chọn</button><button class="pri" id="bd">Bắt đầu</button></div>`;
  const ve = () => {
    $$('.nhom').forEach(d => {
      const o = $$('input', d), n = o.filter(x => x.checked).length;
      $('small', d).textContent = n ? `đã chọn ${n}/${o.length}` : `${o.length} bài`;
      $('.ca', d).textContent = n === o.length ? 'Bỏ chọn cả nhóm' : 'Chọn cả nhóm';
    });
    const n = chon.size; $('#tatca').textContent = n === tatCa().length ? 'Bỏ chọn tất cả' : `Chọn tất cả ${tatCa().length} bài`; $('#ke').disabled = !baiKe();
    $('.chot span').textContent = n < 2 ? (n ? 'Chọn thêm ít nhất 1 bài' : 'Chọn ít nhất 2 bài') : `${n} bài, ${gop(baiTron()).length} mục`;
    $('#bd').disabled = n < 2; $('#bo').disabled = !n;
  };
  noiPhan(trangChon);
  const baiKe = () => { const c = BAI_CO_SAN.map(b => chon.has(b.id)).lastIndexOf(true); return c < 0 ? cua(cd.cap || 'HSK 1')[0] : BAI_CO_SAN[c + 1]; };   // bài sau bài xa nhất đã chọn
  $('#tatca').onclick = () => { const o = $$('.nhom input'), on = o.some(x => !x.checked); o.forEach(x => x.checked = on); ghi(); };
  $('#ke').onclick = () => { const b = baiKe(), o = $(`.nhom input[value="${b.id}"]`); o.checked = true; o.closest('details').open = true; ghi(); };
  const ghi = () => { $$('.nhom input').forEach(o => o.checked ? chon.add(o.value) : chon.delete(o.value)); datCD('tron', [...chon]); ve(); };
  $$('.nhom').forEach(d => {
    d.onchange = ghi;
    $('.ca', d).onclick = () => { const o = $$('input', d), on = o.some(x => !x.checked); o.forEach(x => x.checked = on); ghi(); };
  });
  $('#bo').onclick = () => { $$('.nhom input').forEach(o => o.checked = false); ghi(); };
  $('#bd').onclick = () => location.hash = '#/tron/hoc';
  ve();
}
function trangTron(man, on) {      // on: 'chua' hoặc 'quen' thì ôn danh sách đó trong mọi bài
  const cac = on ? tatCa() : baiTron(); if (!on && cac.length < 2) return trangChon();
  const lay = p => { const d = gop(cac, p); return on ? d.filter(x => ON[on][1](x)) : d; }, goc = on ? '#/on/' + on : '#/tron/hoc', kSo = on ? 'soOn' : 'so', macDinh = on ? 'het' : 20;
  const het = lay(), ghep = man === 'ghep', co = Object.keys(LOAI).filter(k => het.some(x => x.loai === k));
  const loai = co.includes(cd.loai) ? cd.loai : 'all', so = [20, 50, 'het'].includes(cd[kSo]) ? cd[kSo] : macDinh;
  const kho = het.filter(x => ghep ? x.loai !== 'tu' && tachTu(x.goc).length > 1 : loai === 'all' || x.loai === loai);
  const khoa = [on, cd.phan, ghep ? 'ghep' : loai, so], it = so === 'het' || kho.length <= so;
  const ds = luot[khoa] ??= it ? kho : layThe(kho, so); ds.tron = true;
  const ten = cac.slice(0, 4).map(b => (b.nhom ? b.nhom + ' ' : '') + b.ten).join('; ') + (cac.length > 4 ? ` và ${cac.length - 4} bài khác` : '');
  app.innerHTML = `${on ? `<a class="back" href="#/">← Tất cả bài</a><h1>${ON[on][0]}</h1><p>${ON[on][2]}</p>` : `<a class="back" href="#/chon">← Chọn lại bài</a><h1>Trộn ${cac.length} bài</h1><p>${esc(ten)}</p>`}${nutPhan(k => lay(k).length)}
  <nav aria-label="Cách học">${Object.entries(MAN).map(([k, [t]]) => `<a href="${goc}/${k}" ${k === man ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <div class="row bar">${ghep || co.length < 2 ? '' : `<label>Học <select id="tr-loai"><option value="all">Tất cả (${het.length})</option>${co.map(k => `<option value="${k}">${LOAI[k]} (${het.filter(x => x.loai === k).length})</option>`).join('')}</select></label>`}
  <label>Mỗi lượt <select id="tr-so"><option value="20">20 mục</option><option value="50">50 mục</option><option value="het">Tất cả (${kho.length})</option></select></label>${it ? '' : `<button id="tr-khac">Lấy ${so} mục khác</button>`}</div><div id="man"></div>`;
  const lai = id => { phim = null; synth?.cancel(); trangTron(man, on); $(id)?.focus({preventScroll: true}); };
  noiPhan(() => trangTron(man, on));
  if ($('#tr-loai')) { $('#tr-loai').value = loai; $('#tr-loai').onchange = e => { datCD('loai', e.target.value); lai('#tr-loai'); }; }
  $('#tr-so').value = so; $('#tr-so').onchange = e => { datCD(kSo, +e.target.value || 'het'); lai('#tr-so'); };
  if (!it) $('#tr-khac').onclick = () => { luot = {}; lai('#tr-khac'); };
  if (ds.length) MAN[man][1]($('#man'), ds); else if (on && !het.length) $('#man').innerHTML = `<p>${ON[on][3]}</p>`; else $('#man').innerHTML = `<p>Các bài đã chọn chưa có mục nào phù hợp trong nhóm ${PHAN[cd.phan][0]}.</p>`;
}

function trangSoan(b) {
  const v = b || {ten: '', tu: '', cum: '', cau: ''};
  const o = (k, nhan, vd) => `<label for="f-${k}">${nhan}</label><textarea id="f-${k}" spellcheck="false" placeholder="${vd}">${'\n' + esc(v[k].trim())}</textarea>`;
  app.innerHTML = `<a class="back" href="#/${b ? 'bai/' + b.id : ''}">← Quay lại</a><h1>${b ? 'Sửa bài' : 'Thêm bài'}</h1>
  <p>Mỗi dòng một mục: chữ Trung | pinyin | nghĩa. Có thể bỏ pinyin: chữ Trung | nghĩa. Dán thẳng từ Excel cũng được.</p>
  <form><label for="f-ten">Tên bài</label><input id="f-ten" required maxlength="80" value="${esc(v.ten)}">
  ${o('tu', 'Từ vựng: từ', '学习 | xuéxí | học tập')}${o('cum', 'Từ vựng: cụm từ', '学习 汉语 | xuéxí Hànyǔ | học tiếng Trung')}${o('cau', 'Bài khóa: câu', '我 学习 汉语 。 | Wǒ xuéxí Hànyǔ. | Tôi học tiếng Trung.')}
  <p>Trong cụm từ và câu, đặt dấu cách giữa các từ để phần ghép câu tách đúng. Nếu không đặt, ứng dụng tự tách.</p>
  <div class="row"><button class="pri">Lưu bài</button>${b ? '<button type="button" id="xoa">Xóa bài</button>' : ''}</div></form>`;
  $('form').onsubmit = e => {
    e.preventDefault();
    const m = {id: b?.id || 'toi-' + Date.now().toString(36), ten: $('#f-ten').value.trim()};
    if (!m.ten) return toast('Hãy đặt tên bài.');
    for (const k in LOAI) {
      m[k] = $('#f-' + k).value.trim();
      const s = docDong(m[k], k).find(x => x.loi);
      if (s) { $('#f-' + k).focus(); return toast(`Dòng này thiếu nghĩa hoặc thiếu dấu |: ${s.loi}`); }
    }
    if (doc(m).length < 2) return toast('Bài cần ít nhất 2 mục để xáo trộn.');
    const moi = b ? cuaToi.map(c => c === b ? m : c) : [m, ...cuaToi];
    if (!save('bai', moi)) return;
    cuaToi = moi; location.hash = '#/bai/' + m.id;
  };
  if (b) $('#xoa').onclick = () => {
    if (!confirm(`Xóa bài "${b.ten}"? Không thể lấy lại nếu chưa sao lưu.`)) return;
    cuaToi = cuaToi.filter(c => c !== b); delete nho[b.id]; delete quen[b.id]; delete ngheLo[b.id]; save('nghelo', ngheLo); save('bai', cuaToi); save('nho', nho); save('quen', quen); location.hash = '#/';
  };
}

let baiCu;
function di() {
  phim = null; synth?.cancel();
  const [, t, id, man] = location.hash.split('/'), b = tatCa().find(x => x.id === id);
  if (t === 'bai' && b) trangBai(b, Object.hasOwn(MAN, man) ? man : 'the');
  else if (t === 'soan' && (id === 'moi' || cuaToi.includes(b))) trangSoan(b);
  else if (t === 'chon') trangChon();
  else if (t === 'on' && Object.hasOwn(ON, id)) trangTron(Object.hasOwn(MAN, man) ? man : id === 'nghe' ? 'nghe' : 'the', id);
  else if (t === 'tron') trangTron(Object.hasOwn(MAN, man) ? man : 'the');
  else trangChu();
  if (!man || id !== baiCu) scrollTo(0, 0);
  baiCu = id;
}
addEventListener('hashchange', di);
addEventListener('keydown', e => { if (phim && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest('select,input,textarea,a') && !(e.key === ' ' && e.target.closest('button:not(.flip)'))) phim(e); });
di();

/* ---------- Cài đặt PWA ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.();
const cai = $('#install'), daCai = matchMedia('(display-mode:standalone)').matches || navigator.standalone;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let moi;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); moi = e; cai.hidden = false; });
addEventListener('appinstalled', () => cai.hidden = true);
if (ios && !daCai) cai.hidden = false;
cai.onclick = async () => {
  if (!moi) return toast('Trên iPhone, iPad: mở bằng Safari, bấm nút Chia sẻ, chọn "Thêm vào MH chính".');
  moi.prompt(); await moi.userChoice; moi = null; cai.hidden = true;
};
}
