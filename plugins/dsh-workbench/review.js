import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const skillName = 'group-meeting-material-review';
const branches = new Set(['progress', 'result', 'blocker', 'next']);
const skillPath = new URL(`./skills/${skillName}/SKILL.md`, import.meta.url);
const sha = value => createHash('sha256').update(value).digest('hex');

export class ReviewError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function requiredText(value, max) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new ReviewError('文字为空或过长。');
  return value.trim();
}

export function createReviewer(ctx, readSource, extract) {
  const directory = path.join(process.env.DSH_HOME || path.join(homedir(), '.dsh'), 'group-meeting-reviews');
  const raw = readFileSync(skillPath, 'utf8');
  const content = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
  ctx.skills.register({ name: skillName, description: '先查原始材料，再逐个追问影响汇报结论的缺口。',
    content, source: 'runtime' });
  const jobs = new Map();

  return async (payload, group, signal) => {
    const filename = path.join(directory, `${sha(group.root)}.json`);
    const prior = jobs.get(filename) ?? Promise.resolve();
    const current = prior.catch(() => {}).then(async () => {
      signal.throwIfAborted();
      const state = await load(filename);
      if (payload.action === 'review/load') return state;
      if (payload.action === 'review/start') {
        if (state) return state;
        const sources = await collect(group, payload.transcriptions, readSource, extract, signal);
        const draft = { revision: 0, skill: skillName, items: [], sources, question: null, discussion: [] };
        await suggest(ctx, draft, signal);
        await save(filename, draft);
        return draft;
      }

      if (!state) throw new ReviewError('请先梳理本周材料。', 409);
      if (payload.revision !== state.revision) throw new ReviewError('汇报要点已更新，请刷新后重试。', 409);
      if (payload.action === 'review/handoff') {
        const confirmed = state.items.filter(item => item.status === 'accepted');
        if (!confirmed.length) throw new ReviewError('请先确认至少一条要汇报的要点。', 409);
        await validateSources(confirmed, state, group, readSource, signal);
        return { items: confirmed, sources: state.sources.filter(source => confirmed.some(item => item.sources.includes(source.id))) };
      }

      if (payload.action === 'review/answer') {
        if (!state.question) throw new ReviewError('当前没有待回答的问题。', 409);
        const reply = requiredText(payload.text, 4000);
        const source = { id: `A${state.discussion.length + 1}`, label: '用户补充', text: reply, kind: 'answer' };
        state.discussion.push({ question: state.question.text, answer: reply, source: source.id });
        state.sources.push(source);
        await suggest(ctx, state, signal);
      } else {
        const item = state.items.find(candidate => candidate.id === payload.item);
        if (!item) throw new ReviewError('该要点已不存在。', 404);
        if (payload.action === 'review/edit') {
          const text = requiredText(payload.text, 1000);
          if (text !== item.text) {
            item.text = text;
            item.status = 'pending';
          }
        } else if (payload.action === 'review/confirm') {
          if (!['accepted', 'excluded'].includes(payload.status)) throw new ReviewError('无效的确认状态。');
          if (payload.status === 'accepted') await validateSources([item], state, group, readSource, signal);
          item.status = payload.status;
        } else if (payload.action === 'review/move') {
          const target = state.items.findIndex(candidate => candidate.id === payload.target);
          if (target < 0) throw new ReviewError('排序目标已不存在。', 404);
          state.items.splice(state.items.indexOf(item), 1);
          state.items.splice(target, 0, item);
        } else {
          throw new ReviewError('未知的梳理操作。');
        }
      }
      state.revision += 1;
      await save(filename, state);
      return state;
    });
    jobs.set(filename, current);
    try {
      return await current;
    } finally {
      if (jobs.get(filename) === current) jobs.delete(filename);
    }
  };
}

async function load(filename) {
  try {
    return JSON.parse(await readFile(filename, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

async function save(filename, data) {
  await mkdir(path.dirname(filename), { recursive: true });
  const temporary = `${filename}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(data, null, 2), { flag: 'wx' });
    await rename(temporary, filename);
  } finally {
    await unlink(temporary).catch(() => {});
  }
}

async function collect(group, transcriptions, readSource, extract, signal) {
  const result = [];
  const entries = [...group.entries.values()].filter(entry => entry.supported);
  entries.sort((a, b) => a.relative.localeCompare(b.relative));
  for (const entry of entries) {
    signal.throwIfAborted();
    const file = await readSource(group.root, entry, signal);
    const image = ['png', 'jpg', 'jpeg', 'webp'].includes(entry.extension);
    const anchors = image ? [{ id: 'image', kind: 'image', label: '原图', text: '' }]
      : await extract(entry.extension, file.bytes, signal);
    for (const anchor of anchors) {
      const key = `${entry.id}:${file.version}:${anchor.id}`;
      const supplied = anchor.status === 'needs-transcription' && Object.hasOwn(transcriptions ?? {}, key)
        ? transcriptions[key] : undefined;
      const supplemented = typeof supplied === 'string' && supplied.trim();
      result.push({ ...anchor,
        ...(supplemented ? { text: requiredText(supplied, 4000), status: 'transcribed', label: `${anchor.label} · 手工补录` } : {}),
        anchor: anchor.id, id: `S${result.length + 1}`, file: entry.id,
        relative: entry.relative, version: file.version });
    }
  }
  if (!result.some(source => source.text)) throw new ReviewError('请加入至少一份有文字的实验记录或组会笔记。');
  return result;
}

async function validateSources(items, state, group, readSource, signal) {
  const ids = new Set(items.flatMap(item => item.sources));
  const checked = new Map();
  for (const source of state.sources) {
    if (!ids.has(source.id) || !source.file) continue;
    const entry = group.entries.get(source.file);
    if (!entry) throw new ReviewError('原材料已移出目录，需重新核对该条要点。', 409);
    if (!checked.has(entry.id)) checked.set(entry.id, (await readSource(group.root, entry, signal)).version);
    if (checked.get(entry.id) !== source.version) throw new ReviewError('原材料已更新，需重新核对该条要点。', 409);
  }
}

async function suggest(ctx, state, signal) {
  const deadline = AbortSignal.any([signal, AbortSignal.timeout(120000)]);
  const skill = await ctx.skills.get(skillName, { signal: deadline });
  if (!skill?.content || skill.provider !== 'runtime') throw new ReviewError('DSH 未加载组会材料梳理 Skill。', 503);
  const model = ctx.get('agentDefaultModel')?.currentSelection();
  if (!model?.provider || !model.model) throw new ReviewError('请先在 DSH 模型设置中选择可用的模型。', 503);

  const input = JSON.stringify({
    evidence: state.sources.map(({ id, relative, kind, label, status, text }) => ({ id, relative, kind, label, status, text })),
    existingItems: state.items.map(({ text, status }) => ({ text, status })),
    discussion: state.discussion,
  });
  if (Buffer.byteLength(input, 'utf8') > 180000) throw new ReviewError('本周资料文字超过单次梳理容量，请选择更小的材料目录。');
  const response = ctx.llm.stream({ ...model, maxTokens: 6200, signal: deadline,
    system: `已加载 Skill：${skillName}\n\n${skill.content}`,
    messages: [{ role: 'user', content: [{ type: 'text', text: input }] }],
  });
  let output = '';
  let finish;
  for await (const chunk of response) {
    if (chunk.type === 'text-delta') output += chunk.text;
    if (chunk.type === 'finish') finish = chunk.reason;
  }
  if (finish?.kind !== 'stop') {
    const code = finish?.failure?.code;
    if (['MISSING_CREDENTIAL', 'INVALID_CREDENTIAL', 'AUTH', 'NO_ADAPTER'].includes(code)) {
      throw new ReviewError('当前 DSH 模型不可用。请登录或在模型设置中配置凭据后重试。', 503);
    }
    const status = [finish?.kind, code].filter(value => typeof value === 'string' && /^[\w-]{1,40}$/.test(value)).join(' / ');
    throw new ReviewError(`DSH 模型本次未完成梳理${status ? `（${status}）` : ''}，可重试。`, 502);
  }
  let parsed;
  try {
    parsed = JSON.parse(output.trim().replace(/^```(?:json)?\s*([\s\S]+?)\s*```$/, '$1'));
  } catch {
    throw new ReviewError('模型返回的结构不符合梳理 Skill，请重试。', 502);
  }
  if (!Array.isArray(parsed?.items) || parsed.items.length > 30 || !('question' in parsed)) {
    throw new ReviewError('模型返回的条目或追问格式不正确。', 502);
  }
  const sourceIds = new Set(state.sources.map(source => source.id));
  function references(ids) {
    if (!Array.isArray(ids) || ids.length === 0 || !ids.every(id => sourceIds.has(id))) {
      throw new ReviewError('模型引用了未读取的来源，请重试。', 502);
    }
    return [...new Set(ids)];
  }
  for (const candidate of parsed.items) {
    if (!branches.has(candidate?.branch)) throw new ReviewError('模型返回了无效的汇报分类。', 502);
    const text = requiredText(candidate.text, 1000);
    const sources = references(candidate.sources);
    if (!state.items.some(item => item.branch === candidate.branch && item.text === text)) {
      state.items.push({ id: randomUUID(), branch: candidate.branch, text, sources, status: 'pending' });
    }
  }
  const question = parsed.question;
  if (question === null) {
    state.question = null;
  } else {
    const text = requiredText(question?.text, 700);
    const recommendation = requiredText(question.recommendation, 700);
    const sources = references(question.sources);
    state.question = { text, recommendation, sources };
    if (state.discussion.some(round => round.question === text)) state.question = null;
  }
  state.model = { provider: model.provider, name: model.model };
}
