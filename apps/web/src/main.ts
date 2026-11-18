import './styles.css';
import { chapters, gates, recipe, stages, type Gate } from './data.ts';

function required<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`missing element: ${selector}`);
  return el;
}

/* ---------- theme ---------- */

const root = document.documentElement;
const themeButton = required<HTMLButtonElement>('#theme');

function setTheme(theme: 'light' | 'dark'): void {
  root.setAttribute('data-theme', theme);
  themeButton.textContent = theme === 'light' ? '☾ DARK' : '☀ LIGHT';
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`);
  try {
    localStorage.setItem('vhs-theme', theme);
  } catch {
    // Storage may be blocked; the toggle still works for this page load.
  }
}

const forced = new URLSearchParams(location.search).get('theme');
let initial: 'light' | 'dark' = 'light';
if (forced === 'dark' || forced === 'light') {
  initial = forced;
} else {
  try {
    initial = localStorage.getItem('vhs-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    initial = 'light';
  }
}
setTheme(initial);
themeButton.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});

/* ---------- data-driven sections ---------- */

const stageList = required<HTMLDivElement>('#stage-list');
stageList.innerHTML = stages
  .map(
    (stage, index) => `
    <div class="stage reveal">
      <b>${String(index + 1).padStart(2, '0')} ${stage.name.toUpperCase()}</b>
      <span>${stage.cause}</span>
      <code>${stage.filters}</code>
    </div>`,
  )
  .join('');

const gateList = required<HTMLDivElement>('#gate-list');
const gateTag: Record<Gate['state'], string> = {
  pass: 'PASS',
  pending: 'OWNER',
  locked: 'LOCKED',
};
gateList.innerHTML = gates
  .map(
    (gate) => `
    <div class="gate reveal">
      <b>${gate.id}</b>
      <p>${gate.label}</p>
      <span class="tag ${gate.state}">${gateTag[gate.state]}</span>
    </div>`,
  )
  .join('');

required<HTMLElement>('#recipe-fingerprint').textContent = recipe.fingerprint;
required<HTMLElement>('#recipe-sha').textContent = recipe.outputSha256;
required<HTMLElement>('#recipe-filtergraph').textContent = recipe.filtergraph;
required<HTMLElement>('#recipe-bytes').textContent = recipe.bytes.toLocaleString('en-US');
required<HTMLElement>('#recipe-ffmpeg').textContent = recipe.ffmpeg;

/* ---------- before / after slider ---------- */

const comparison = required<HTMLDivElement>('#comparison');
const afterLayer = required<HTMLDivElement>('#after-layer');
const slider = required<HTMLInputElement>('#compare-slider');
const handle = required<HTMLDivElement>('#compare-handle');

function paintComparison(value: number): void {
  afterLayer.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
  handle.style.left = `${value}%`;
  comparison.setAttribute('aria-valuenow', String(value));
}
slider.addEventListener('input', () => paintComparison(Number(slider.value)));
paintComparison(Number(slider.value));

/* ---------- copy command ---------- */

const copyButton = required<HTMLButtonElement>('#copy-filtergraph');
const copyNote = required<HTMLElement>('#copy-note');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(recipe.filtergraph);
    copyNote.textContent = 'FILTERGRAPH COPIED';
  } catch {
    copyNote.textContent = 'CLIPBOARD UNAVAILABLE';
  }
});

/* ---------- console preview (interface only, no fabricated jobs) ---------- */

const stepBody = required<HTMLElement>('#step-body');
const tabs = required<HTMLElement>('#tabs');
const appNote = required<HTMLElement>('#app-note');

const shortHash = `${recipe.outputSha256.slice(0, 8)}…${recipe.outputSha256.slice(-4)}`;

const stepViews: Record<string, string> = {
  source: `
    <div class="choices">
      <div class="choice on"><img src="/media/frames/1993-lombard-f20.png" alt=""><span><span class="t">1993 PANASONIC NV-S6</span><br><span class="s">reference frame · 4:3</span></span></div>
      <div class="choice"><img src="/media/frames/1994-pxl2000-f08.png" alt=""><span><span class="t">1994 PXL-2000</span><br><span class="s">reference frame · 4:3</span></span></div>
      <div class="choice"><img src="/media/frames/vcr-mechanism-f10.png" alt=""><span><span class="t">VCR MECHANISM</span><br><span class="s">reference frame · 4:3</span></span></div>
    </div>
    <div class="hint">Source picker preview. Client footage enters here when the API is live.</div>`,
  preset: `
    <div class="choices">
      <div class="choice on"><span><span class="t">VHS</span><br><span class="s">first · default</span></span></div>
      <div class="choice"><span><span class="t">HI8 / VHS-C</span><br><span class="s">second · behind gate</span></span></div>
      <div class="choice"><span><span class="t">MINIDV / DV</span><br><span class="s">third · behind gate</span></span></div>
    </div>
    <div class="hint">One preset per spot. Hi8 and MiniDV ship after VHS gates pass.</div>`,
  render: `
    <div class="log">
      <div><b>ffmpeg</b> ${recipe.ffmpeg} · cpu only</div>
      <div><b>seed</b> ${recipe.seed} · fixed noise</div>
      <div><b>filtergraph</b> pinned · no per-job tuning</div>
      <div><b>output</b> ${recipe.bytes.toLocaleString('en-US')} bytes · 4:3 · 30s</div>
    </div>
    <div class="hint">Fixed chain. The golden-master render is the real proof in the Proof chapter.</div>`,
  output: `
    <div class="frames" style="grid-template-columns:1fr 1fr;margin-top:0">
      <figure><img src="/media/proof/before.png" alt=""><figcaption><span>SOURCE</span><b>BEFORE</b></figcaption></figure>
      <figure><img src="/media/proof/after.png" alt=""><figcaption><span>FINISHED</span><b>AFTER</b></figcaption></figure>
    </div>
    <div class="kv" style="margin-top:12px">
      <b>HASH</b><span class="hot">sha256:${shortHash}</span>
      <b>STATUS</b><span>golden master pass</span>
    </div>
    <div class="hint">Download is not live. The still above is the real deterministic render.</div>`,
};

let activeStep = 'source';
function showStep(step: string): void {
  const view = stepViews[step];
  if (!view) return;
  activeStep = step;
  stepBody.innerHTML = view;
  appNote.textContent = `STEP ${step.toUpperCase()} · INTERFACE PREVIEW · NO LIVE JOB`;
  for (const button of tabs.querySelectorAll<HTMLButtonElement>('button[data-step]')) {
    const on = button.dataset.step === activeStep;
    button.classList.toggle('on', on);
    button.setAttribute('aria-selected', String(on));
  }
}
tabs.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const button = target.closest<HTMLButtonElement>('button[data-step]');
  if (button?.dataset.step) showStep(button.dataset.step);
});
showStep('source');

/* ---------- chapter rail ---------- */

const rail = required<HTMLElement>('#rail');
rail.innerHTML = chapters
  .map(
    (chapter, index) =>
      `<a href="#${chapter.id}" data-chapter="${chapter.id}"><span>${String(index).padStart(2, '0')}</span> ${chapter.label.toUpperCase()}</a>`,
  )
  .join('');

const railLinks = [...rail.querySelectorAll<HTMLAnchorElement>('a')];
const sections = [...document.querySelectorAll<HTMLElement>('main section')];

const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      for (const link of railLinks) {
        link.classList.toggle('on', link.dataset.chapter === id);
      }
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
sections.forEach((section) => spy.observe(section));
