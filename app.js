/* www.xinmx.com AT歌词识别工作台交互 —— 所有内容来自 data.js */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var text = SITE.text || {};
  var $ = function (sel) { return document.querySelector(sel); };

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------- 文案注入 data-text ---------- */
  function injectText() {
    document.querySelectorAll('[data-text]').forEach(function (node) {
      var v = text[node.getAttribute('data-text')];
      if (v != null) node.textContent = v;
    });
    if (text.documentTitle) document.title = text.documentTitle;
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var box = $('#toast');
    if (!box) return;
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('show'); }, 3200);
  }

  /* ---------- 顶栏快捷入口 ---------- */
  function renderTopActions() {
    var box = $('#top-actions');
    if (!box) return;
    (SITE.topActions || []).forEach(function (a) {
      var b = el('button', 't-' + (a.kind || 'ghost'), a.label);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (a.label.indexOf('下载') === 0 && SITE.downloadUrl) {
          window.open(SITE.downloadUrl, '_blank', 'noopener');
        } else {
          toast(a.tip || a.label);
        }
      });
      box.appendChild(b);
    });
  }

  /* ---------- 引擎选择 ---------- */
  function renderEngines() {
    var row = $('#engine-row');
    if (!row) return;
    (SITE.engines || []).forEach(function (e) {
      var b = el('button', 'engine' + (e.active ? ' on' : '') + (e.tone === 'magenta' ? ' tone-magenta' : ''), e.name);
      b.type = 'button';
      b.title = e.tip || e.name;
      b.setAttribute('aria-pressed', e.active ? 'true' : 'false');
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(row.children, function (c) { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
        b.classList.add('on');
        b.setAttribute('aria-pressed', 'true');
        var status = $('#status-text');
        if (status) status.textContent = '引擎已切换 · ' + e.name + ' · ' + (e.tip || '本机就绪');
        toast('已切换引擎：' + e.name);
      });
      row.appendChild(b);
    });
  }

  /* ---------- 队列筛选 ---------- */
  function renderQueueTabs() {
    var box = $('#queue-tabs');
    if (!box) return;
    (SITE.queueTabs || []).forEach(function (t, i) {
      var b = el('button', '', t.label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(box.children, function (c) { c.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        var count = $('#queue-count');
        if (count) count.textContent = (files.length ? files.length + ' 个文件 · ' : '') + t.label;
      });
      box.appendChild(b);
    });
  }

  /* ---------- 队列操作 ---------- */
  function renderQueueActions() {
    var box = $('#queue-actions');
    if (!box) return;
    (SITE.queueActions || []).forEach(function (a) {
      var b = el('button', 'btn btn-' + (a.kind || 'ghost'), a.label);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (a.id === 'add') { openFilePicker(); return; }
        if (a.id === 'clear' && files.length) {
          files = []; renderFiles(); toast('队列已清空'); return;
        }
        toast(a.tip || a.label);
      });
      box.appendChild(b);
    });
  }

  /* ---------- 文件列表（拖入 / 点击添加） ---------- */
  var files = [];
  function renderFiles() {
    var list = $('#file-list');
    var inner = $('.drop-inner');
    if (!list) return;
    if (!files.length) {
      list.hidden = true;
      if (inner) inner.hidden = false;
      var c = $('#queue-count');
      if (c) c.textContent = text.queueCount || '空队列';
      return;
    }
    if (inner) inner.hidden = true;
    list.hidden = false;
    list.innerHTML = '';
    files.forEach(function (name) {
      var li = el('li', '', '<span class="fn"></span><span>待识别</span>');
      li.querySelector('.fn').textContent = name;
      list.appendChild(li);
    });
    var c = $('#queue-count');
    if (c) c.textContent = files.length + ' 个文件 · 待识别';
  }
  function addFiles(names) {
    names.forEach(function (n) { if (files.indexOf(n) < 0) files.push(n); });
    renderFiles();
    toast('已加入 ' + names.length + ' 个文件（演示）');
  }
  function openFilePicker() {
    var input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'audio/*';
    input.addEventListener('change', function () {
      var names = [];
      Array.prototype.forEach.call(input.files || [], function (f) { names.push(f.name); });
      if (names.length) addFiles(names);
    });
    input.click();
  }
  function initDropzone() {
    var dz = $('#dropzone');
    if (!dz) return;
    dz.addEventListener('click', function (e) {
      if (e.target.closest('.file-list')) return;
      openFilePicker();
    });
    dz.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFilePicker(); }
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('dragover'); });
    });
    dz.addEventListener('drop', function (e) {
      var names = [];
      Array.prototype.forEach.call(e.dataTransfer.files || [], function (f) { names.push(f.name); });
      if (names.length) addFiles(names);
      else toast(text.dropHint || '拖入音频或文件夹');
    });
  }

  /* ---------- 播放控制（演示计时器） ---------- */
  var DUR = 215000;   // 演示时长 3分35秒（毫秒）
  var pos = 0, rate = 1, playing = false, tick = null;
  function fmt(ms) {
    ms = Math.max(0, Math.min(DUR, ms));
    var m = Math.floor(ms / 60000);
    var s = Math.floor(ms % 60000 / 1000);
    var c = Math.floor(ms % 1000 / 10);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + String(c).padStart(2, '0');
  }
  function drawTime() {
    var t = $('#timecode');
    if (t) t.textContent = fmt(pos) + ' / ' + fmt(DUR);
  }
  function setPlaying(on) {
    playing = on;
    var btn = $('#play-btn');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var label = $('#play-label');
    if (label) label.textContent = on ? '暂停' : '播放';
    clearInterval(tick);
    if (on) {
      tick = setInterval(function () {
        pos += 100 * rate;
        if (pos >= DUR) { pos = DUR; setPlaying(false); }
        drawTime();
      }, 100);
    }
  }
  function initTransport() {
    drawTime();
    var pb = $('#play-btn');
    if (pb) pb.addEventListener('click', function () { setPlaying(!playing); });
    var back = $('#nudge-back');
    if (back) back.addEventListener('click', function () { pos = Math.max(0, pos - 100); drawTime(); });
    var fwd = $('#nudge-fwd');
    if (fwd) fwd.addEventListener('click', function () { pos = Math.min(DUR, pos + 100); drawTime(); });
    var rates = [1, 1.25, 1.5, 2, 0.75, 0.5], ri = 0;
    var rb = $('#rate-btn');
    if (rb) rb.addEventListener('click', function () {
      ri = (ri + 1) % rates.length;
      rate = rates[ri];
      rb.textContent = rate.toFixed(2).replace(/0$/, '').replace(/\.$/, '') + 'x';
    });
    var wave = $('#wave-area');
    if (wave) wave.addEventListener('click', function (e) {
      var r = wave.getBoundingClientRect();
      pos = Math.round((e.clientX - r.left) / r.width * DUR);
      drawTime();
    });
  }

  /* ---------- 时间轴（空状态 + 示例行） ---------- */
  function renderTimeline() {
    var body = $('#tl-body');
    var count = $('#line-count');
    if (!body) return;
    var demo = (SITE.text && SITE.text.tlDemoRows) || [];
    if (!demo.length) return;
    body.innerHTML = '';
    demo.forEach(function (row) {
      var r = el('div', 'tl-row');
      r.setAttribute('role', 'row');
      r.innerHTML = '<span role="cell"></span><span role="cell"></span>';
      r.children[0].textContent = row[0];
      r.children[1].textContent = row[1];
      body.appendChild(r);
    });
    if (count) count.textContent = String(demo.length);
  }

  /* ---------- 底部操作 ---------- */
  function renderFooterActions() {
    var box = $('#footer-actions');
    if (!box) return;
    (SITE.footerActions || []).forEach(function (a) {
      var b = el('button', 'btn btn-' + (a.kind || 'ghost'), a.label);
      b.type = 'button';
      b.addEventListener('click', function () { toast(a.tip || a.label); });
      box.appendChild(b);
    });
    var v = $('#view-lrc');
    if (v) v.addEventListener('click', function () {
      toast('演示站点：识别完成后可在 App 内查看 / 导出 LRC');
    });
  }

  /* ---------- 声纹装饰条 ---------- */
  function renderWaveBars() {
    var box = $('.wave-bars');
    if (!box) return;
    var html = '';
    for (var i = 0; i < 90; i++) {
      var h = 6 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 46);
      html += '<i style="--h:' + h + 'px"></i>';
    }
    box.innerHTML = html;
  }

  /* ---------- 启动 ---------- */
  function init() {
    injectText();
    renderTopActions();
    renderEngines();
    renderQueueTabs();
    renderQueueActions();
    initDropzone();
    renderWaveBars();
    initTransport();
    renderTimeline();
    renderFooterActions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
