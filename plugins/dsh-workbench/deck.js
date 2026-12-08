import { stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ReviewError } from './review.js';

const renderer = fileURLToPath(new URL('./deck.py', import.meta.url));
const editor = fileURLToPath(new URL('./edit_deck.py', import.meta.url));
const evidenceEditor = fileURLToPath(new URL('./evidence_deck.py', import.meta.url));
const diagramEditor = fileURLToPath(new URL('./diagram_deck.py', import.meta.url));
const maxEncodedDraft = 4 * Math.ceil(26 * 1024 * 1024 / 3);
const chapters = {
  result: ['目前进展与数据', '关键结果'],
  progress: ['目前进展与数据', '本周进展'],
  blocker: ['当前问题与证据', '待核问题'],
  next: ['总结与计划', '下一步'],
};
const layouts = {
  statement: { id: 'statement', label: '要点通栏' },
  evidence: { id: 'evidence', label: '要点与出处' },
  'figure-side': { id: 'figure-side', label: '左图右文' },
  'figure-wide': { id: 'figure-wide', label: '上图下文' },
};

export function planLayouts({ items, sources }) {
  const byId = new Map(sources.map(source => [source.id, source]));
  return items.map(item => {
    const references = item.sources.map(id => byId.get(id));
    const images = references.filter(source => source.kind === 'image');
    const [chapter, topic] = chapters[item.branch];
    const options = ['statement', 'evidence'];
    let recommended = item.branch === 'result' && references.length > 1 ? 'evidence' : 'statement';
    let reason = recommended === 'evidence' ? '把对比和出处并列，便于回查。' : '要点通栏适合集中呈现这条已确认内容。';
    if (images.length === 1) {
      options.push('figure-side', 'figure-wide');
      recommended = item.text.length > 52 ? 'figure-side' : 'figure-wide';
      reason = '该条关联一张原图。预览核对图题和坐标后，可选择图文版式。';
    }
    const textSources = references.filter(source => source.kind !== 'image');
    const visibleSources = (textSources.length ? textSources : references).map(source => source.relative
      ? `${path.posix.basename(source.relative, path.posix.extname(source.relative))}（${source.label.split(' · ').at(-1)}）`
      : source.label);
    return { id: item.id, chapter, topic, text: item.text, references, visibleSources,
      image: images.length === 1 ? images[0] : null, recommended, reason,
      layouts: options.map(id => layouts[id]) };
  });
}

export function chooseLayouts(pages, choices) {
  if (!choices || Array.isArray(choices) || typeof choices !== 'object' ||
    Object.keys(choices).length !== pages.length ||
    pages.some(page => !Object.hasOwn(choices, page.id) || !page.layouts.some(layout => layout.id === choices[page.id]))) {
    throw new ReviewError('版式选择与当前已确认要点不一致，请重新进入版式选择。', 409);
  }
  return pages.map(page => ({ ...page, layout: choices[page.id] }));
}

export async function createDraft(ctx, pages, choices, group, readSource, signal) {
  const selected = chooseLayouts(pages, choices);
  const home = process.env.DSH_HOME || path.join(homedir(), '.dsh');
  const template = process.env.GROUP_MEETING_PPT_TEMPLATE || path.join(home, 'templates', 'group-meeting.pptx');
  const templateStat = await stat(template).catch(() => null);
  if (!templateStat?.isFile()) {
    throw new ReviewError('请在 DSH 配置目录的 templates 中放入组模板 group-meeting.pptx，或设置 GROUP_MEETING_PPT_TEMPLATE。', 503);
  }
  const images = new Map();
  let total = 0;
  for (const page of selected) {
    if (!page.layout.startsWith('figure-') || images.has(page.image.file)) continue;
    const entry = group.entries.get(page.image.file);
    if (!entry) throw new ReviewError('原图已移出材料目录，请重新确认要点。', 409);
    const { bytes, version } = await readSource(group.root, entry, signal);
    if (version !== page.image.version) throw new ReviewError('原图已更新，请重新确认要点。', 409);
    total += bytes.length;
    if (total > 24 * 1024 * 1024) throw new ReviewError('选用原图共超过 24 MB，请压缩原图并重新确认。', 422);
    images.set(page.image.file, bytes.toString('base64'));
  }
  const payload = { template, images: Object.fromEntries(images), pages: selected.map(page => ({
    chapter: page.chapter, topic: page.topic, text: page.text, layout: page.layout, image: page.image?.file,
    visibleSources: page.visibleSources,
    sources: page.references.map(source => source.relative ? source.relative + ' · ' + source.label : source.label),
  })) };
  const result = await runDeckTool(ctx, renderer, payload, signal, '生成 PPT 失败，请检查课题组模板和图片。');
  return Buffer.from(result.pptx, 'base64');
}

export async function runDraftEditor(ctx, action, payload, signal) {
  if (action !== 'deck/inspect-diagram' && (typeof payload.draft !== 'string' || payload.draft.length > maxEncodedDraft)) {
    throw new ReviewError('请选择不超过 26 MB 的工作台 PPT 初稿。');
  }
  if (action === 'deck/edit' && (!payload.changes || typeof payload.changes !== 'object')) {
    throw new ReviewError('请先微调页面后再导出。');
  }
  if (action === 'deck/import-evidence') {
    const { draft, source, sourcePage, targetPage, labels } = payload;
    if (typeof source !== 'string' || source.length > maxEncodedDraft || !Number.isSafeInteger(sourcePage) || !Number.isSafeInteger(targetPage)) {
      throw new ReviewError('请选择不超过 26 MB 的原稿以及有效页码。');
    }
    return runDeckTool(ctx, evidenceEditor, { draft, source, sourcePage, targetPage, labels }, signal,
      '无法导入原稿中的图表，请检查 PPTX 文件。');
  }
  if (['deck/inspect-diagram', 'deck/import-diagram', 'deck/strip-sources'].includes(action)) {
    const { draft, source, sourcePage, targetPage, region } = payload;
    if (action !== 'deck/strip-sources' && (typeof source !== 'string' || source.length > maxEncodedDraft || !Number.isSafeInteger(sourcePage))) {
      throw new ReviewError('请选择不超过 26 MB 的原稿以及有效页码。');
    }
    return runDeckTool(ctx, diagramEditor, { action, draft, source, sourcePage, targetPage, region }, signal,
      '无法处理原稿中的示意图。');
  }
  const input = { draft: payload.draft, ...(action === 'deck/edit' && { changes: payload.changes }) };
  return runDeckTool(ctx, editor, input, signal, '无法处理 PPT 初稿，请检查文件和本机依赖。');
}

async function runDeckTool(ctx, script, payload, signal, errorMessage) {
  const deadline = AbortSignal.any([signal, AbortSignal.timeout(60000)]);
  const env = { PYTHONIOENCODING: 'utf-8', PYTHONDONTWRITEBYTECODE: '1' };
  const python = await ctx.subprocess.resolveExecutable(process.platform === 'win32' ? 'python' : 'python3', env, deadline);
  if (!python) throw new ReviewError('找不到生成 PPT 所需的 Python。', 503);
  const child = ctx.subprocess.spawn({ argv: [python, script], cwd: path.dirname(script), env,
    signal: deadline, graceMs: 500,
    stdio: { stdin: 'pipe', stdout: { maxBytes: 40 * 1024 * 1024 }, stderr: 'ignore' } });
  child.stdin.on('error', () => {});
  child.stdin.end(JSON.stringify(payload));
  const status = await child.done;
  const output = child.collected.stdout.readFrom(0);
  if (status.exitCode !== 0 || output.lossy) throw new ReviewError(errorMessage, 422);
  const result = JSON.parse(output.text);
  if (result.error) throw new ReviewError(result.error, 422);
  return result;
}
