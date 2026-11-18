/* ============================================================
 * www.xinmx.com 工作台内容配置 —— 产品：AT歌词识别
 * 版式参考「主页.pdf」工作台稿；所有文案与列表集中在这里，换产品只改本文件。
 * 字标动效配方来自 brand/logo-lab.html（四层描边流动）。
 * ============================================================ */
window.SITE = {
  text: {
    brandName: 'XINMX.COM',
    wordmark: 'XINMX.COM',
    subline: 'OFFLINE LYRIC DECK // 四引擎 ONNX 推理 · 自动打轴 · 导出 LRC / SRT / JSON',
    subline2: '本机推理 · 无网络请求 · 音频不上传',
    badge: '100% 离线 · 零上传',
    engineHead: '识别引擎 / ENGINE SELECT · 4/4 个离线模型就绪 · 点击切换',
    engineHint: '青=默认 品红=兼容 · 四款权重均在本机，切换即时生效',
    queueHead: 'QUEUE / 识别队列',
    queueCount: '空队列',
    dropTitle: '拖入音频或文件夹',
    dropHint: '可多选 · 按文件名顺序逐音识别',
    followLabel: '跟随播放',
    waveTitle: '— 等待音频 —',
    waveHint: '载入音频后显示声纹 · 点击可跳转',
    standbyTitle: 'STANDBY · 等待音频',
    standbyDesc: '识别完成后，同名歌词文件会自动写入该音频所在目录。',
    viewLrc: '查看 LRC',
    timelineHead: '歌词时间轴 / TIMELINE',
    lineUnit: '行',
    colTime: 'PLAY TIME / 时间',
    colLyric: 'LYRIC / 歌词',
    tlEmpty: '等待识别结果 · 时间码与文字可直接在此修改',
    statusText: '就绪 · 4/4 个离线模型 · ONNX Runtime 本机推理',
    footerNote: '音频不出本机 · 服务只监听 127.0.0.1'
  },

  // 顶栏快捷入口（演示按钮，点击给出提示）
  topActions: [
    { label: '下载 App', kind: 'cyan', tip: '演示站点：在 data.js 的 downloadUrl 填入真实 DMG 地址即可下载' },
    { label: '引擎管理', kind: 'ghost', tip: '四款 ONNX 权重已在本机 · 可在包内菜单 ⌘E 管理' },
    { label: '识别设置', kind: 'ghost', tip: '切窗、缝合、双引擎复核等参数在 App 内设置' },
    { label: '联系发布者 ↗', kind: 'magenta', tip: '访问 www.xinmx.com 获取更多信息' }
  ],

  // 下载入口占位地址（填入真实地址后「下载 App」按钮直接跳转）
  downloadUrl: '',

  // 四个离线引擎（tone: cyan=默认/兼容配色 magenta=兼容）
  engines: [
    { id: 'paraformer', name: 'PARAFORMER-LARGE', tone: 'cyan', tip: '中文高精度 · token 级时间戳' },
    { id: 'sensevoice', name: 'SENSEVOICE-SMALL', tone: '', tip: '最快 · 中英日韩粤 · 默认引擎' },
    { id: 'qwen', name: 'QWEN2-ASR', tone: 'magenta', active: true, tip: '52 语言 / 22 方言 · 说唱方言最强' },
    { id: 'funasr', name: 'FUNASR-NANO', tone: '', tip: '长句稳定 · 带标点 · 中英日' }
  ],

  // 队列筛选标签
  queueTabs: [
    { id: 'all', label: '全部' },
    { id: 'running', label: '识别中' },
    { id: 'done', label: '已识别' }
  ],

  // 队列操作按钮：primary 青 / danger 品红 / ghost 灰
  queueActions: [
    { id: 'add', label: '添加音频', kind: 'primary', tip: '演示站点：真实 App 支持拖入音频或整个文件夹' },
    { id: 'start', label: '开始队列', kind: 'danger', tip: '演示站点：识别在原生 App 内运行，音频不出本机' },
    { id: 'stop', label: '停止', kind: 'ghost', tip: '当前没有运行中的识别任务' },
    { id: 'clear', label: '清空', kind: 'ghost', tip: '队列已经是空的' }
  ],

  // 底部操作栏
  footerActions: [
    { id: 'redo', label: '重新识别', kind: 'cyan', tip: '演示站点：识别功能在原生 App 内提供' },
    { id: 'export', label: '导出 LRC', kind: 'magenta', tip: '演示站点：识别完成后可在 App 内导出 LRC / SRT / JSON' },
    { id: 'reveal', label: '在访达中显示', kind: 'cyan', tip: '演示站点：LRC 会写入音频同目录' },
    { id: 'lang', label: '中文（普通话）', kind: 'ghost', tip: '可选：粤语 / English / 日本語 / 한국어 / 自动检测' },
    { id: 'settings', label: '设置…', kind: 'ghost', tip: '演示站点：详细设置在 App 内' },
    { id: 'proof', label: '线上校对…', kind: 'magenta', tip: '演示站点：如需人工校对请到 www.xinmx.com' }
  ]
};
