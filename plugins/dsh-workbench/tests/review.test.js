import assert from 'node:assert/strict';
import { mkdtemp, readdir, rmdir, unlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createReviewer } from '../review.js';
import { chooseLayouts, planLayouts } from '../deck.js';

test('confirmed, ordered items are the only layout input and remain tied to source versions', async t => {
  const home = await mkdtemp(path.join(tmpdir(), 'group-meeting-review-'));
  const formerHome = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  const store = path.join(home, 'group-meeting-reviews');
  t.after(async () => {
    if (formerHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = formerHome;
    for (const name of await readdir(store).catch(() => [])) await unlink(path.join(store, name));
    await rmdir(store).catch(() => {});
    await rmdir(home);
  });

  const definitions = new Map();
  const ctx = {
    get: () => ({ currentSelection: () => ({ provider: 'fixture', model: 'fixture' }) }),
    skills: {
      register: skill => definitions.set(skill.name, { ...skill, provider: 'runtime' }),
      get: name => definitions.get(name),
    },
    llm: {
      async *stream(request) {
        assert.match(request.system, /已加载 Skill：group-meeting-material-review/);
        const data = JSON.parse(request.messages[0].content[0].text);
        assert.equal(data.evidence[0].text, '拉伸速度 50 mm/min，重复次数待核。');
        assert.equal(data.evidence[1].status, 'transcribed');
        assert.equal(data.evidence[1].text, '扫描页记载了样品制备条件。');
        const reply = data.discussion.at(-1);
        if (reply) assert.equal(data.evidence.at(-1).text, '保持待核。');
        yield { type: 'text-delta', text: JSON.stringify({
          items: reply ? [] : [
            { branch: 'progress', text: '记录了测试条件', sources: ['S1'] },
            { branch: 'result', text: '展示同条件下的对照', sources: ['S1', 'S2'] },
            { branch: 'next', text: '补记重复测试次数', sources: ['S1'] },
          ],
          question: reply ? null : { text: '重复了几次？', recommendation: '查原始实验记录。', sources: ['S1'] },
        }) };
        yield { type: 'finish', reason: { kind: 'stop' } };
      },
    },
  };

  const word = { id: 'word', relative: '1.docx', extension: 'docx', supported: true };
  const pdf = { id: 'pdf', relative: '2.pdf', extension: 'pdf', supported: true };
  const group = { root: path.join(home, 'material-folder'), entries: new Map([[word.id, word], [pdf.id, pdf]]) };
  const signal = new AbortController().signal;
  const versions = new Map([[word.id, 'word-v1'], [pdf.id, 'pdf-v1']]);
  const source = async (_root, entry) => ({ version: versions.get(entry.id), bytes: Buffer.alloc(0) });
  const extract = async extension => extension === 'docx'
    ? [{ id: 'p-3', kind: 'paragraph', label: '正文第 3 段', text: '拉伸速度 50 mm/min，重复次数待核。' }]
    : [{ id: 'page-2', kind: 'page', page: 2, label: '原 PDF 第 2 页', status: 'needs-transcription', text: '' }];
  let run = createReviewer(ctx, source, extract);
  let review = await run({ action: 'review/start', transcriptions: { 'pdf:pdf-v1:page-2': '扫描页记载了样品制备条件。' } }, group, signal);
  const [progress, result, next] = review.items.map(item => item.id);
  const apply = async (operation, body = {}) => {
    review = await run({ action: `review/${operation}`, revision: review.revision, ...body }, group, signal);
    return review;
  };
  const handoff = () => run({ action: 'review/handoff', revision: review.revision }, group, signal);

  await assert.rejects(handoff, /至少一条/);
  await apply('answer', { text: '保持待核。' });
  assert.equal(review.question, null);
  await apply('edit', { item: result, text: '在 50 mm/min 下对照曲线' });
  await apply('move', { item: result, target: progress });
  await apply('confirm', { item: result, status: 'accepted' });
  await apply('confirm', { item: progress, status: 'accepted' });
  await apply('confirm', { item: next, status: 'excluded' });
  const approved = await handoff();
  const pages = planLayouts(approved);
  assert.deepEqual(pages.map(page => page.id), [result, progress]);
  assert.deepEqual(pages.map(page => page.recommended), ['evidence', 'statement']);
  assert.deepEqual(chooseLayouts(pages, { [progress]: 'statement', [result]: 'statement' }).map(page => page.id),
    [result, progress]);
  assert.throws(() => chooseLayouts(pages, { [result]: 'statement', [next]: 'statement' }), /版式选择/);
  assert.throws(() => chooseLayouts(pages, { [result]: 'figure-wide', [progress]: 'statement' }), /版式选择/);

  const image = { id: 'figure', kind: 'image', relative: '实验A/拉伸曲线.png', label: '原图' };
  const illustrated = planLayouts({ items: [{ ...approved.items[0], sources: ['figure'] }], sources: [image] });
  assert.equal(illustrated[0].recommended, 'figure-wide');
  assert.equal(chooseLayouts(illustrated, { [result]: 'figure-side' })[0].image, image);

  run = createReviewer(ctx, source, extract);
  review = await run({ action: 'review/load' }, group, signal);
  assert.equal(review.items[0].text, '在 50 mm/min 下对照曲线');
  assert.equal(review.items[0].status, 'accepted');
  await apply('edit', { item: result, text: '在相同条件下对照曲线' });
  assert.deepEqual((await handoff()).items.map(item => item.id), [progress]);
  versions.set(word.id, 'word-v2');
  await assert.rejects(handoff, /原材料已更新/);
});
