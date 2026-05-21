const I18N = {
  zh: {
    title: '页面检查与摘录',
    scan: '扫描当前页',
    sample: '加载样例',
    ready: '准备好了。所有数据只在本地处理。',
    scanned: '已完成扫描。',
    sampleLoaded: '已加载样例数据。',
    scanFailed: '无法扫描当前页。请确认页面允许扩展访问，或先加载样例查看效果。',
    score: '检查分',
    issues: '问题',
    fields: '字段',
    pageInfo: '页面信息',
    pageTitle: '标题',
    description: '描述',
    checklist: '检查清单',
    issueList: '问题列表',
    noScan: '还没有扫描结果。',
    noIssues: '暂无问题。',
    notes: '备注',
    notesPlaceholder: '写下复查说明、客户反馈或下一步动作。',
    exportMd: '导出 Markdown',
    exportCsv: '导出 CSV',
    passRatio: '{pass}/{total} 通过',
    high: '高',
    medium: '中',
    low: '低',
    checks: {
      title: '页面标题',
      description: 'Meta 描述',
      h1: 'H1 结构',
      imageAlt: '图片 alt',
      fieldLabel: '表单标签',
      buttonText: '按钮文字',
      linkText: '链接文字'
    },
    detail: {
      titlePass: '页面标题长度合理。',
      titleFail: '页面标题缺失或过长。',
      descriptionPass: 'Meta 描述存在。',
      descriptionFail: 'Meta 描述缺失或过短。',
      h1Pass: '页面有且只有一个 H1。',
      h1Fail: 'H1 数量不是 1 个。',
      imageAltPass: '图片 alt 覆盖较好。',
      imageAltFail: '部分图片缺少 alt。',
      fieldLabelPass: '可见表单字段都有可识别标签。',
      fieldLabelFail: '部分表单字段缺少 label、aria-label 或 placeholder。',
      buttonTextPass: '按钮文字较清楚。',
      buttonTextFail: '部分按钮缺少可识别文字。',
      linkTextPass: '链接文字较清楚。',
      linkTextFail: '存在 click here、read more 等泛链接文字。'
    }
  },
  en: {
    title: 'Page check and clip',
    scan: 'Scan current page',
    sample: 'Load sample',
    ready: 'Ready. Data stays in this browser.',
    scanned: 'Scan complete.',
    sampleLoaded: 'Sample data loaded.',
    scanFailed: 'Cannot scan this page. Check extension access, or load the sample first.',
    score: 'Score',
    issues: 'Issues',
    fields: 'Fields',
    pageInfo: 'Page info',
    pageTitle: 'Title',
    description: 'Description',
    checklist: 'Checklist',
    issueList: 'Issues',
    noScan: 'No scan yet.',
    noIssues: 'No issues found.',
    notes: 'Notes',
    notesPlaceholder: 'Add review notes, client feedback, or next steps.',
    exportMd: 'Export Markdown',
    exportCsv: 'Export CSV',
    passRatio: '{pass}/{total} passed',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    checks: {
      title: 'Page title',
      description: 'Meta description',
      h1: 'H1 structure',
      imageAlt: 'Image alt text',
      fieldLabel: 'Form labels',
      buttonText: 'Button text',
      linkText: 'Link text'
    },
    detail: {
      titlePass: 'The page title has a usable length.',
      titleFail: 'The page title is missing or too long.',
      descriptionPass: 'A meta description is present.',
      descriptionFail: 'The meta description is missing or too short.',
      h1Pass: 'The page has exactly one H1.',
      h1Fail: 'The H1 count is not 1.',
      imageAltPass: 'Image alt coverage looks reasonable.',
      imageAltFail: 'Some images are missing alt text.',
      fieldLabelPass: 'Visible form fields have recognizable labels.',
      fieldLabelFail: 'Some form fields are missing a label, aria-label, or placeholder.',
      buttonTextPass: 'Buttons have clear text.',
      buttonTextFail: 'Some buttons have no recognizable text.',
      linkTextPass: 'Links have clear text.',
      linkTextFail: 'Generic link text such as click here or read more was found.'
    }
  }
};

const SAMPLE_SNAPSHOT = {
  capturedAt: new Date().toISOString(),
  url: 'https://example-store.test/products/day-pack',
  title: 'Day Pack - Example Store',
  description: 'A compact product page for a daily carry backpack.',
  canonical: 'https://example-store.test/products/day-pack',
  lang: 'en',
  viewport: { width: 1440, height: 900 },
  counts: { headings: 6, links: 18, images: 7, fields: 4, buttons: 5 },
  headings: [
    { level: 'h1', text: 'Day Pack' },
    { level: 'h2', text: 'Features' },
    { level: 'h2', text: 'Shipping and returns' }
  ],
  links: [
    { text: 'Product details', href: 'https://example-store.test/products/day-pack#details' },
    { text: 'Read more', href: 'https://example-store.test/blog/backpack-fit' }
  ],
  images: [
    { src: 'hero.jpg', alt: 'Green commuter backpack on a desk', width: 1200, height: 900 },
    { src: 'detail.jpg', alt: '', width: 800, height: 600 }
  ],
  fields: [
    { tag: 'input', type: 'email', name: 'email', id: 'email', label: 'Email', required: true },
    { tag: 'input', type: 'text', name: 'discount', id: 'discount', label: '', required: false }
  ],
  buttons: [
    { text: 'Add to cart', type: 'button' },
    { text: '', type: 'button' }
  ]
};

const state = {
  lang: localStorage.getItem('pageproof-lang') || 'zh',
  snapshot: null,
  analysis: null
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function t(key, params = {}) {
  const parts = key.split('.');
  let value = I18N[state.lang];
  for (const part of parts) value = value?.[part];
  if (!value) return key;
  return Object.entries(params).reduce((text, [name, replacement]) => text.replace(`{${name}}`, replacement), value);
}

function setStatus(key) {
  $('#status').textContent = t(key);
}

function applyI18n() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  $$('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  $$('[data-i18n-placeholder]').forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  $$('[data-lang]').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === state.lang);
  });
  if (state.snapshot) render();
}

function evaluateSnapshot(snapshot) {
  const checks = [];
  const issues = [];
  const addCheck = (id, passed, severity, detailPass, detailFail) => {
    checks.push({
      id,
      label: t(`checks.${id}`),
      passed,
      severity,
      detail: passed ? t(`detail.${detailPass}`) : t(`detail.${detailFail}`)
    });
    if (!passed) {
      issues.push({
        severity,
        title: t(`checks.${id}`),
        detail: t(`detail.${detailFail}`)
      });
    }
  };

  const h1Count = snapshot.headings.filter((item) => item.level === 'h1').length;
  const missingAlt = snapshot.images.filter((image) => !image.alt && image.width > 80 && image.height > 80).length;
  const missingLabels = snapshot.fields.filter((field) => !field.label).length;
  const blankButtons = snapshot.buttons.filter((button) => !button.text).length;
  const genericLinks = snapshot.links.filter((link) => /^(click here|read more|learn more|more|here)$/i.test(link.text)).length;

  addCheck('title', Boolean(snapshot.title && snapshot.title.length <= 70), 'medium', 'titlePass', 'titleFail');
  addCheck('description', Boolean(snapshot.description && snapshot.description.length >= 50), 'medium', 'descriptionPass', 'descriptionFail');
  addCheck('h1', h1Count === 1, 'high', 'h1Pass', 'h1Fail');
  addCheck('imageAlt', missingAlt === 0, 'medium', 'imageAltPass', 'imageAltFail');
  addCheck('fieldLabel', missingLabels === 0, 'high', 'fieldLabelPass', 'fieldLabelFail');
  addCheck('buttonText', blankButtons === 0, 'medium', 'buttonTextPass', 'buttonTextFail');
  addCheck('linkText', genericLinks === 0, 'low', 'linkTextPass', 'linkTextFail');

  const penalty = issues.reduce((sum, issue) => sum + ({ high: 14, medium: 9, low: 5 }[issue.severity] || 6), 0);
  const score = Math.max(0, 100 - penalty);
  return { checks, issues, score, passCount: checks.filter((item) => item.passed).length };
}

function severityLabel(severity) {
  return t(severity);
}

function render() {
  const snapshot = state.snapshot;
  state.analysis = evaluateSnapshot(snapshot);
  const { checks, issues, score, passCount } = state.analysis;

  $('#scoreValue').textContent = score;
  $('#issueCount').textContent = issues.length;
  $('#fieldCount').textContent = snapshot.counts.fields;
  $('#pageUrl').textContent = snapshot.url || '--';
  $('#pageTitle').textContent = snapshot.title || '--';
  $('#pageDescription').textContent = snapshot.description || '--';
  $('#passRatio').textContent = t('passRatio', { pass: passCount, total: checks.length });

  $('#checklist').classList.remove('empty');
  $('#checklist').innerHTML = checks.map((check) => `
    <article class="check-row ${check.passed ? 'pass' : ''}">
      <span class="dot"></span>
      <div>
        <strong>${escapeHtml(check.label)}</strong>
        <p>${escapeHtml(check.detail)}</p>
      </div>
    </article>
  `).join('');

  if (!issues.length) {
    $('#issuesList').classList.add('empty');
    $('#issuesList').textContent = t('noIssues');
    return;
  }

  $('#issuesList').classList.remove('empty');
  $('#issuesList').innerHTML = issues.map((issue) => `
    <article class="issue-row">
      <span class="dot"></span>
      <div>
        <strong><span class="severity">${escapeHtml(severityLabel(issue.severity))}</span> · ${escapeHtml(issue.title)}</strong>
        <p>${escapeHtml(issue.detail)}</p>
      </div>
    </article>
  `).join('');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[char]));
}

function hasChromeApi() {
  return Boolean(globalThis.chrome?.tabs && globalThis.chrome?.scripting && globalThis.chrome?.runtime);
}

function queryActiveTab() {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const error = chrome.runtime.lastError;
      if (error) reject(error);
      else resolve(tabs[0]);
    });
  });
}

function executeContentScript(tabId) {
  return new Promise((resolve, reject) => {
    chrome.scripting.executeScript({ target: { tabId }, files: ['content.js'] }, () => {
      const error = chrome.runtime.lastError;
      if (error && !String(error.message).includes('Cannot access')) reject(error);
      else resolve();
    });
  });
}

function requestSnapshot(tabId) {
  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tabId, { type: 'PAGEPROOF_COLLECT' }, (response) => {
      const error = chrome.runtime.lastError;
      if (error) reject(error);
      else if (!response?.ok) reject(new Error(response?.error || 'No response'));
      else resolve(response.snapshot);
    });
  });
}

async function scanCurrentPage() {
  if (!hasChromeApi()) {
    state.snapshot = SAMPLE_SNAPSHOT;
    setStatus('sampleLoaded');
    render();
    return;
  }

  try {
    const tab = await queryActiveTab();
    await executeContentScript(tab.id);
    state.snapshot = await requestSnapshot(tab.id);
    setStatus('scanned');
    render();
  } catch {
    setStatus('scanFailed');
  }
}

function loadSample() {
  state.snapshot = { ...SAMPLE_SNAPSHOT, capturedAt: new Date().toISOString() };
  setStatus('sampleLoaded');
  render();
}

function markdownReport() {
  if (!state.snapshot || !state.analysis) return '';
  const notes = $('#notes').value.trim();
  const lines = [
    '# PageProof Clip Report',
    '',
    `- URL: ${state.snapshot.url}`,
    `- Title: ${state.snapshot.title || 'Missing'}`,
    `- Captured: ${state.snapshot.capturedAt}`,
    `- Score: ${state.analysis.score}/100`,
    `- Issues: ${state.analysis.issues.length}`,
    '',
    '## Issues',
    ''
  ];

  if (!state.analysis.issues.length) {
    lines.push('- No issues found.');
  } else {
    state.analysis.issues.forEach((issue) => {
      lines.push(`- [${issue.severity}] ${issue.title}: ${issue.detail}`);
    });
  }

  if (notes) {
    lines.push('', '## Notes', '', notes);
  }

  return lines.join('\n');
}

function csvReport() {
  if (!state.analysis) return '';
  const rows = [['severity', 'title', 'detail']];
  state.analysis.issues.forEach((issue) => rows.push([issue.severity, issue.title, issue.detail]));
  return rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
}

function download(filename, content, type) {
  if (!content) return;
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $('#scanBtn').addEventListener('click', scanCurrentPage);
  $('#sampleBtn').addEventListener('click', loadSample);
  $('#exportMdBtn').addEventListener('click', () => download('pageproof-report.md', markdownReport(), 'text/markdown'));
  $('#exportCsvBtn').addEventListener('click', () => download('pageproof-issues.csv', csvReport(), 'text/csv'));
  $$('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      state.lang = button.dataset.lang;
      localStorage.setItem('pageproof-lang', state.lang);
      applyI18n();
      setStatus(state.snapshot ? 'scanned' : 'ready');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  applyI18n();
  const params = new URLSearchParams(window.location.search);
  const requestedLang = params.get('lang');
  if (requestedLang === 'en' || requestedLang === 'zh') {
    state.lang = requestedLang;
    localStorage.setItem('pageproof-lang', state.lang);
    applyI18n();
  }
  if (params.get('sample') === '1') {
    loadSample();
  }
});
