window.__ModuleLoader__.load({
  id: '@local/group-meeting-ppt-workbench',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const id = 'group-meeting-ppt-workbench';
    const api = '/api/group-meeting-materials';
    const css = `
.gm-materials{height:100%;overflow:auto;padding:28px;color:var(--dsw-alias-label-primary,#212f29);background:var(--dsw-alias-bg-base,#fafcfb);font:inherit}
.gm-materials h1{margin:0 0 6px;font-size:24px}.gm-materials h2{font-size:15px;margin:0 0 12px}.gm-materials p{margin:0 0 12px}.gm-head{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:22px}.gm-workspace{display:grid;grid-template-columns:minmax(200px,290px) minmax(0,1fr);gap:16px}.gm-card{min-width:0;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:10px;padding:15px;background:var(--dsw-alias-bg-layer-1,#fff)}.gm-button{font:inherit;padding:7px 10px;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:7px;color:inherit;background:transparent;cursor:pointer}.gm-primary{background:#176348;color:white;border-color:#176348}.gm-button:disabled{opacity:.55;cursor:default}.gm-rows{display:grid;gap:6px}.gm-row{text-align:left;width:100%;overflow-wrap:anywhere}.gm-row[aria-current=true]{background:#17634818;border-color:#388567}.gm-caption{display:block;opacity:.78;font-size:12px;margin-top:2px}.gm-notice{padding:10px 0}.gm-notice:empty{display:none}.gm-anchor-body{white-space:pre-wrap;overflow-wrap:anywhere;background:#17634810;border-radius:7px;padding:12px;margin-top:10px}.gm-preview{margin-top:12px;max-width:100%;max-height:590px;object-fit:contain;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:6px}.gm-detail{margin-top:17px}.gm-detail h3{margin:0 0 5px;font-size:16px}.gm-error{color:var(--dsw-alias-label-danger,#b53b2f)}
.gm-transcription{display:grid;gap:6px;margin-top:10px}.gm-transcription textarea{font:inherit;color:inherit;background:transparent;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:6px;padding:8px;resize:vertical}
.gm-actions{display:flex;flex-wrap:wrap;gap:8px}.gm-review{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,315px);gap:18px}.gm-graph{padding:16px;display:grid;gap:12px;background:var(--dsw-alias-bg-layer-1,#edf4f0);border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:10px}.gm-root{justify-self:start;padding:8px 13px;border-radius:7px;background:#176348;color:white;font-weight:650}.gm-branches{margin-left:12px;border-left:1px solid #86ab98;padding-left:18px;display:grid;gap:8px}.gm-node{position:relative;padding:10px;border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:8px;background:var(--dsw-alias-bg-base,#fff)}.gm-node:before{position:absolute;left:-19px;top:22px;border-top:1px solid #86ab98;width:18px;content:''}.gm-node[aria-current=true]{border-color:#388567;background:#17634812}.gm-node-head{display:flex;justify-content:space-between;align-items:center;gap:9px;margin-bottom:5px}.gm-handle{cursor:grab;font-size:16px}.gm-pill{font-size:12px;background:#17634818;border-radius:20px;padding:2px 7px}.gm-node-title{background:transparent;border:0;color:inherit;font:inherit;text-align:left;padding:2px 0;cursor:pointer}.gm-node .gm-actions{margin-top:7px}.gm-review textarea{width:100%;min-height:56px;padding:7px;border:1px solid #86ab98;border-radius:6px;background:var(--dsw-alias-bg-base,#fff);color:inherit;font:inherit;resize:vertical}.gm-question{margin-bottom:16px;border-left:3px solid #a67a35}.gm-question p{margin-bottom:6px}.gm-evidence .gm-rows{margin-bottom:8px}.gm-layouts{display:grid;gap:9px}.gm-preview-small{max-height:380px}
@media(max-width:850px){.gm-review{grid-template-columns:1fr}}
.gm-review textarea{box-sizing:border-box}
@media(max-width:650px){.gm-workspace{grid-template-columns:1fr}.gm-materials{padding:15px}}
.gm-deck{display:grid;grid-template-columns:minmax(200px,245px) minmax(0,1fr);gap:18px;align-items:start}.gm-deck-page{display:grid;gap:14px}.gm-deck-page .gm-actions{align-items:center}.gm-layout-control{display:flex;gap:9px;align-items:center}.gm-layout-control select{padding:6px 10px;border:1px solid #89a89a;border-radius:7px;background:var(--dsw-alias-bg-base,#fff);color:inherit;font:inherit}.gm-layout-stage{display:grid;place-items:center;padding:16px;background:var(--dsw-alias-bg-base,#eef3f0);border:1px solid var(--dsw-alias-border-l1,#dce5df);border-radius:8px}.gm-paper{width:min(100%,960px);aspect-ratio:16/9;display:flex;flex-direction:column;background:#fff;color:#111;border:1px solid #d6dfd8;box-shadow:0 6px 18px #142c2010;container-type:inline-size;overflow:hidden}.gm-paper-title{text-align:center;padding:1.25% 0 1.05%;font:700 4.1cqw 'Microsoft YaHei',sans-serif;border-bottom:3px solid #800000}.gm-paper-body{display:grid;grid-template-columns:minmax(0,1fr);gap:1cqw 3cqw;min-height:0;flex:1;padding:2.2% 4.5% 4%;font:400 2.55cqw/1.45 'Microsoft YaHei',sans-serif;align-content:start}.gm-paper-topic{font-weight:700;color:#0000cc;margin-bottom:1.35cqw}.gm-paper-point{white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto}.gm-paper-body.gm-evidence-layout{grid-template-columns:1.35fr 1fr}.gm-paper-body.gm-evidence-layout .gm-paper-point{max-height:33cqw}.gm-paper-evidence{font-size:1.85cqw;overflow:auto;max-height:33cqw}.gm-paper-evidence ul{padding-left:1.3em;margin:0;overflow-wrap:anywhere}.gm-paper-figure{min-width:0;min-height:0;display:grid;place-items:center}.gm-paper-figure img{width:100%;height:100%;object-fit:contain;min-height:0}.gm-paper-body.gm-figure-side{grid-template-columns:1.5fr 1fr;grid-template-rows:auto minmax(0,1fr);align-content:stretch}.gm-figure-side .gm-paper-topic,.gm-figure-wide .gm-paper-topic{grid-column:1/-1;margin-bottom:.2cqw}.gm-paper-body.gm-figure-wide{grid-template-rows:auto minmax(0,1fr) auto;align-content:stretch}.gm-figure-wide .gm-paper-point{max-height:7cqw}.gm-download-status:empty{display:none}
@media(max-width:850px){.gm-deck{grid-template-columns:1fr}}
.gm-edit-area{display:grid;grid-template-columns:minmax(155px,200px) minmax(0,1fr) minmax(175px,220px);gap:16px;align-items:start}.gm-edit-paper{position:relative}.gm-edit-rule{position:absolute;top:13.9%;left:0;width:100%;border-top:3px solid #800000;box-shadow:0 2px 2px #0003;pointer-events:none}.gm-edit-object{position:absolute;box-sizing:border-box;display:block;min-width:0;padding:0;border:0;background:transparent;color:inherit;text-align:left;white-space:pre-wrap;overflow:auto;overflow-wrap:anywhere;line-height:1.3}.gm-edit-object[data-role=chapter]{text-align:center;line-height:1.22}.gm-edit-object[data-role=chapter]:is(button,textarea){padding-top:.5cqw}.gm-edit-object:is(button,textarea){outline:0;cursor:text;border-radius:2px}.gm-edit-object:is(button,textarea):is(:hover,:focus-visible,[aria-pressed=true]){outline:1px solid #248b64;outline-offset:4px}.gm-edit-object textarea,.gm-edit-object:is(textarea){resize:none}.gm-edit-object[role=note]{pointer-events:none}.gm-edit-object:where(img){object-fit:contain}.gm-editor-tools{display:grid;gap:13px}.gm-editor-tools label{display:grid;gap:5px}.gm-editor-tools label :is(select,input){max-width:100%;padding:6px;border:1px solid #89a89a;border-radius:6px;color:inherit;background:var(--dsw-alias-bg-base,#fff);font:inherit}.gm-editor-tools input[type=color]{width:100%;height:34px;padding:3px}.gm-edit-stage{padding:12px}.gm-edit-caption{margin-top:8px}.gm-edit-file input{display:none}
@media(max-width:1100px){.gm-edit-area{grid-template-columns:minmax(145px,180px) minmax(0,1fr)}.gm-editor-tools{grid-column:2}}
@media(max-width:680px){.gm-edit-area{grid-template-columns:1fr}.gm-editor-tools{grid-column:auto}}
.gm-edit-object:is(button){display:flex;align-items:flex-start}.gm-edit-object:is(button)[data-role=chapter]{justify-content:center}
.gm-import-form{display:grid;gap:8px}.gm-import-form details div{display:grid;gap:8px;margin-top:8px}.gm-native-table{width:100%;height:100%;border-collapse:collapse;font:inherit}.gm-native-table :is(th,td){border:1px solid #cbd2d9;text-align:center;padding:1px 3px}.gm-native-table th{color:#0000cc;background:#f4f7fa}.gm-bar-preview{display:grid;grid-template-rows:minmax(0,1fr) auto auto;gap:.45cqw;height:100%}.gm-bar-groups{display:flex;justify-content:space-around;align-items:stretch;border-bottom:1px solid #aab6bf;background:repeating-linear-gradient(to top,#fff 0,#fff calc(20% - 1px),#e2e8ee calc(20% - 1px),#e2e8ee 20%)}.gm-bar-group{display:flex;align-items:end;justify-content:center;gap:3%;flex:1}.gm-bar{position:relative;width:25%;min-height:1px}.gm-bar-value{position:absolute;bottom:100%;width:100%;text-align:center}.gm-bar-labels,.gm-bar-legend{display:flex;justify-content:space-around;text-align:center;gap:4px}.gm-bar-legend{justify-content:center;gap:1cqw}.gm-bar-key{display:inline-block;width:.85cqw;height:.85cqw;margin-right:.3cqw}
.gm-diagram-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gm-diagram-picker{width:min(900px,calc(100vw - 36px));max-height:calc(100vh - 48px);overflow:auto;color:inherit;background:var(--dsw-alias-bg-base,#fff);border:1px solid #bbcfc4;border-radius:10px;box-sizing:border-box;padding:16px;z-index:30}.gm-diagram-picker::backdrop{background:#152b23a0}.gm-diagram-picker-header{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}.gm-diagram-picker-header h2{margin:0 auto 0 0}.gm-diagram-picker-header label{display:grid;gap:3px}.gm-source-canvas{display:block;width:100%;height:auto;background:white;border:1px solid #c4d5cb;box-sizing:border-box;touch-action:none;cursor:crosshair}.gm-diagram-picker .gm-actions{margin-top:10px}
.gm-materials{
  --gm-ink:#192d25;--gm-muted:#51655b;--gm-line:#dce6df;--gm-green:#14634a;
  --gm-sheet:#fff;--gm-mint:#edf7f1;
  box-sizing:border-box;background:#f4f7f5;color:var(--gm-ink);line-height:1.5;
  padding:clamp(16px,3vw,42px);
}
.gm-materials .gm-head{
  align-items:center;column-gap:24px;margin-bottom:24px;padding-bottom:18px;border-bottom:1px solid var(--gm-line);
}
.gm-materials .gm-head h1{font-size:clamp(24px,2.6vw,34px);line-height:1.22;letter-spacing:-.025em}
.gm-materials .gm-head p{margin:5px 0 0;color:var(--gm-muted)}
.gm-materials .gm-card{background:var(--gm-sheet);border-color:var(--gm-line);border-radius:14px;padding:20px}
.gm-materials :is(button,textarea,input,select,summary):focus-visible{outline:2px solid #228564;outline-offset:2px}
.gm-materials .gm-button{min-height:36px;padding:6px 12px;border-radius:8px;border-color:var(--gm-line);background:var(--gm-sheet)}
.gm-materials .gm-button:hover:not(:disabled){border-color:#70a28b;background:#f4faf6}
.gm-materials .gm-primary{background:var(--gm-green);border-color:var(--gm-green);color:#fff;font-weight:650}
.gm-materials .gm-primary:hover:not(:disabled){background:#104d3a;color:#fff}
.gm-materials .gm-notice:not(:empty){margin-bottom:14px;padding:8px 12px;border-left:3px solid #70a28b;background:var(--gm-mint)}
.gm-materials .gm-workspace{grid-template-columns:minmax(230px,.95fr) minmax(0,1.3fr);gap:16px;align-items:start}
.gm-materials .gm-workspace[data-empty=true]{grid-template-columns:minmax(0,1fr)}
.gm-materials .gm-import-empty{min-height:150px;display:grid;align-content:center;justify-items:start}
.gm-materials :is(.gm-workspace,.gm-question,.gm-evidence) h2{font-size:18px;font-weight:680;overflow-wrap:anywhere}
.gm-materials .gm-material-count{color:var(--gm-muted);font-size:13px;margin-top:-8px}
.gm-materials .gm-material-file{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px 10px;align-items:center;padding:10px}
.gm-materials .gm-material-file[aria-current=true],.gm-materials .gm-workspace .gm-row[aria-current=true]{background:var(--gm-mint);border-color:#72ab91}
.gm-materials .gm-file-type,.gm-materials .gm-file-status{border-radius:5px;background:#f0f4f1;color:#40594b;font-size:11px;font-weight:650;text-align:center;padding:3px 5px;white-space:nowrap}
.gm-materials .gm-file-status[data-read=true]{background:#e5f4ea;color:#175f43}
.gm-materials .gm-file-name{font-weight:570;overflow-wrap:anywhere}
.gm-materials[data-stage=review] .gm-question{background:var(--gm-mint);border:1px solid #cce5d7;margin-bottom:18px}
.gm-materials .gm-question h2{color:var(--gm-green);margin-bottom:7px}
.gm-materials .gm-question-text{font-size:clamp(17px,2vw,23px);font-weight:680;line-height:1.35}
.gm-materials .gm-question-note{color:var(--gm-muted)}
.gm-materials .gm-question .gm-actions,.gm-materials .gm-question .gm-primary{margin-top:10px}
.gm-materials .gm-review{align-items:start;grid-template-columns:minmax(0,1fr) minmax(215px,.36fr)}
.gm-materials .gm-graph{padding:20px;border-radius:14px;background:var(--gm-sheet);border-color:var(--gm-line)}
.gm-materials .gm-graph-head{display:flex;justify-content:space-between;align-items:center;gap:8px 16px;flex-wrap:wrap}
.gm-materials .gm-graph-head h2{font-size:18px;margin:0}
.gm-materials .gm-root{color:#195e44;background:var(--gm-mint);padding:5px 9px;font-size:13px}
.gm-materials .gm-branches{margin-left:7px;padding-left:14px;border-color:#aacbbb;gap:10px}
.gm-materials .gm-node{padding:12px;border-color:var(--gm-line);background:var(--gm-sheet);border-radius:10px}
.gm-materials .gm-node:before{left:-15px;width:14px;border-color:#aacbbb}
.gm-materials .gm-node[aria-current=true]{background:#f7fbf8;border-color:#74a991}
.gm-materials .gm-node-head{font-weight:650}
.gm-materials .gm-node-title{display:block;width:100%;line-height:1.55;overflow-wrap:anywhere}
.gm-materials .gm-pill{background:#eef1ef;color:#4e6056;white-space:nowrap}
.gm-materials .gm-pill[data-status=accepted]{background:#e5f3ea;color:#1b6146}
.gm-materials .gm-pill[data-status=excluded]{background:#f5ecea;color:#784b42}
.gm-materials .gm-review textarea,.gm-materials .gm-question textarea{background:#fff;border:1px solid #b9d1c3;border-radius:8px;line-height:1.5;margin:0;box-sizing:border-box}
.gm-materials .gm-evidence .gm-row{line-height:1.4}
.gm-deck{grid-template-columns:minmax(172px,220px) minmax(0,1fr)}
.gm-edit-area{grid-template-columns:minmax(142px,180px) minmax(0,1fr) minmax(174px,210px)}
.gm-materials .gm-page-nav,.gm-materials .gm-editor-tools{padding:16px}
.gm-page-heading{display:flex;align-items:baseline;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;margin-bottom:12px}
.gm-page-heading h2,.gm-deck-page .gm-preview-title,.gm-editor-tools h2{font-size:17px;margin:0;line-height:1.3;font-weight:680}
.gm-page-heading>span{font-size:12px;color:var(--gm-muted)}
.gm-materials .gm-page-row{
  display:grid;grid-template-columns:25px minmax(0,1fr);align-items:start;gap:8px;
  padding:8px 9px;text-align:left;white-space:normal;line-height:1.35;
}
.gm-materials .gm-page-row[aria-current=true]{background:var(--gm-mint);border-color:#75aa90}
.gm-page-number{display:grid;place-items:center;min-height:24px;border-radius:5px;color:var(--gm-muted);background:#f1f5f2;font-size:12px;font-variant-numeric:tabular-nums}
.gm-page-row[aria-current=true] .gm-page-number{color:#fff;background:var(--gm-green)}
.gm-page-label{display:block;min-width:0}
.gm-page-topic{display:block;font-weight:650;overflow-wrap:anywhere}
.gm-page-label .gm-caption{margin-top:4px;color:var(--gm-muted);opacity:1}
.gm-page-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:4px;color:var(--gm-muted);font-size:12px}
.gm-page-label .gm-edited{color:var(--gm-green);font-weight:650}
.gm-deck-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.gm-deck-page .gm-actions{gap:10px 13px}
.gm-deck-page .gm-layout-control{font-size:13px;font-weight:600}
.gm-layout-control select,.gm-editor-tools label :is(select,input){background:var(--gm-sheet);border-color:#c8d8cf;min-height:36px;border-radius:8px;box-sizing:border-box}
.gm-deck-page .gm-recommendation{margin:0;padding:8px 11px;border-radius:8px;background:var(--gm-mint);color:#2e5543;font-size:13px;line-height:1.5}
.gm-recommendation strong{font-weight:650}
.gm-materials .gm-draft-status{margin-bottom:16px;padding:12px 16px;background:var(--gm-mint)}
.gm-draft-status strong{display:block;color:var(--gm-ink)}
.gm-draft-status p{margin:3px 0 0;color:var(--gm-muted);font-size:13px}
.gm-draft-status .gm-actions{margin-top:9px}
.gm-layout-stage{padding:clamp(11px,2vw,24px);background:#edf3ef;border-color:#d8e4dc;border-radius:10px}
.gm-paper{box-sizing:border-box;border:1px solid #d5e1d8;box-shadow:0 6px 16px #16352318}
.gm-materials .gm-canvas-card{padding:14px}
.gm-canvas-card .gm-page-heading{margin-bottom:10px}
.gm-canvas-card .gm-edit-stage{padding:clamp(8px,1.2vw,16px)}
.gm-canvas-card .gm-edit-caption{margin:10px 1px 0;color:var(--gm-muted);opacity:1}
.gm-editor-tools{gap:10px}
.gm-editor-tools label{min-width:0;font-size:13px;font-weight:600}
.gm-editor-tools .gm-field-name{
  justify-self:start;background:var(--gm-mint);color:var(--gm-green);
  border-radius:6px;padding:3px 8px;font-size:12px;font-weight:650;
}
.gm-editor-tools .gm-import-form summary{cursor:pointer;color:var(--gm-green);font-size:13px;font-weight:650}
.gm-materials .gm-diagram-picker{background:var(--gm-sheet);border-color:var(--gm-line);border-radius:14px}
@media(max-width:1220px){
  .gm-edit-area{grid-template-columns:minmax(142px,180px) minmax(0,1fr)}
  .gm-editor-tools{grid-column:2}
}
@media(max-width:850px){
  .gm-materials :is(.gm-workspace,.gm-review,.gm-deck,.gm-edit-area){grid-template-columns:minmax(0,1fr)}
  .gm-materials .gm-page-nav .gm-rows{display:flex;overflow-x:auto;padding:2px 2px 5px}
  .gm-materials .gm-page-row{flex:0 0 min(160px,78%);width:auto}
  .gm-editor-tools{grid-column:auto}
}
`;

    async function post(payload, signal, asImage = false) {
      const send = window.__DSH_TRANSPORT__?.fetch ?? globalThis.fetch;
      const response = await send(api, {
        method: 'POST', signal, credentials: 'same-origin',
        headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'DSH 材料服务不可用。');
      }
      return asImage ? response.blob() : response.json();
    }

    const branchLabels = { progress: '本周进展', result: '关键结果', blocker: '待核问题', next: '下一步' };
    const statusLabels = { pending: '待确认', accepted: '已确认', excluded: '不纳入' };
    const roles = { chapter: '标题', topic: '副标题', body: '正文' };
    const typefaces = { 'Microsoft YaHei': '微软雅黑', SimSun: '宋体', SimHei: '黑体', DengXian: '等线', Arial: 'Arial', 'Times New Roman': 'Times New Roman' };
    const referenceFormats = { original: '沿用初稿', numeric: '顺序编码 [1]', parenthetical: '括号式（文档名，位置）' };
    function control(text, onClick, disabled = false, extra = {}) {
      return h('button', { type: 'button', className: 'gm-button', onClick, disabled, ...extra }, text);
    }

    function download(blob, filename) {
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement('a');
      link.href = url;
      link.download = filename;
      window.document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function encodeDraft(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = () => reject(new Error('无法读取选中的 PPT 初稿。'));
        reader.readAsDataURL(file);
      });
    }

    function position([x, y, width, height]) {
      return { left: `${x / 12.8}%`, top: `${y / 7.2}%`, width: `${width / 12.8}%`, height: `${height / 7.2}%` };
    }

    function VectorPreview({ size, objects, region, onRegion, overlay = false }) {
      const canvasRef = React.useRef(null);
      const drag = React.useRef(null);
      React.useEffect(() => {
        const context = canvasRef.current?.getContext('2d');
        if (!context) return;
        context.clearRect(0, 0, ...size);
        for (const object of objects) {
          const [x, y, w, h] = object.box;
          context.save();
          context.translate(x + w / 2, y + h / 2);
          context.rotate(object.rotate * Math.PI / 180);
          context.scale(object.flipH ? -1 : 1, object.flipV ? -1 : 1);
          context.translate(-w / 2, -h / 2);
          context.beginPath();
          if (object.geometry === 'line' || h < 2) {
            context.moveTo(0, 0); context.lineTo(w, h);
            if (object.arrow) { context.lineTo(w - 8, h - 4); context.moveTo(w, h); context.lineTo(w - 8, h + 4); }
          } else if (object.geometry === 'ellipse') {
            context.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 2 * Math.PI);
          } else if (object.geometry === 'rightArrow') {
            context.moveTo(0, h * .27); context.lineTo(w * .68, h * .27); context.lineTo(w * .68, 0);
            context.lineTo(w, h / 2); context.lineTo(w * .68, h); context.lineTo(w * .68, h * .73);
            context.lineTo(0, h * .73); context.closePath();
          } else context.rect(0, 0, w, h);
          if (object.fill) { context.fillStyle = `#${object.fill}`; context.fill(); }
          if (object.stroke) { context.strokeStyle = `#${object.stroke}`; context.lineWidth = object.lineWidth || 1; context.stroke(); }
          if (object.text) {
            const lines = object.text.split('\n');
            const font = object.size * 4 / 3;
            context.font = `${object.bold ? 'bold ' : ''}${font}px "Microsoft YaHei", sans-serif`;
            context.fillStyle = `#${object.color}`;
            context.textBaseline = 'top';
            context.textAlign = object.align === 'ctr' ? 'center' : (object.align === 'r' ? 'right' : 'left');
            const textX = object.align === 'ctr' ? w / 2 : (object.align === 'r' ? w - 2 : 2);
            const textY = object.centerY ? Math.max(0, (h - lines.length * font) / 2) : 2;
            lines.forEach((line, i) => context.fillText(line, textX, textY + i * font * 1.16, Math.max(1, w - 3)));
          }
          context.restore();
        }
        if (region) {
          const [l, t, r, b] = region;
          context.fillStyle = '#1763481c'; context.fillRect(l, t, r - l, b - t);
          context.strokeStyle = '#176348'; context.lineWidth = 2; context.strokeRect(l, t, r - l, b - t);
        }
      }, [size, objects, region]);

      function point(event) {
        const frame = event.currentTarget.getBoundingClientRect();
        return [Math.max(0, Math.min(size[0], (event.clientX - frame.left) * size[0] / frame.width)),
          Math.max(0, Math.min(size[1], (event.clientY - frame.top) * size[1] / frame.height))];
      }
      function updateRegion(event) {
        const [x, y] = point(event), [startX, startY] = drag.current;
        onRegion([Math.min(x, startX), Math.min(y, startY), Math.max(x, startX), Math.max(y, startY)]);
      }
      return h('canvas', { ref: canvasRef, width: Math.ceil(size[0]), height: Math.ceil(size[1]),
        className: overlay ? 'gm-diagram-layer' : 'gm-source-canvas',
        'aria-label': overlay ? '原生示意图预览' : '来源页框选画布',
        onPointerDown: onRegion && (event => { drag.current = point(event); event.currentTarget.setPointerCapture(event.pointerId); updateRegion(event); }),
        onPointerMove: onRegion && (event => { if (drag.current) updateRegion(event); }),
        onPointerUp: onRegion && (event => { if (drag.current) updateRegion(event); drag.current = null; }),
        onPointerCancel: onRegion && (() => { drag.current = null; }) });
    }

    function DiagramPicker({ target, busy, error, onRead, onImport, onClose }) {
      const dialog = React.useRef(null);
      const [file, setFile] = React.useState(null);
      const [page, setPage] = React.useState('1');
      const [model, setModel] = React.useState(null);
      const [region, setRegion] = React.useState(null);
      React.useEffect(() => { dialog.current.showModal(); }, []);
      function reset() { setModel(null); setRegion(null); }
      const validPage = Number.isSafeInteger(Number(page)) && Number(page) >= 1;
      const selected = region && region[2] - region[0] > 4 && region[3] - region[1] > 4;
      return h('dialog', { ref: dialog, className: 'gm-diagram-picker', 'aria-label': '导入原生示意图', onCancel: event => {
        event.preventDefault(); if (!busy) onClose();
      } }, h('div', { className: 'gm-diagram-picker-header' }, h('h2', null, `为第 ${target} 页导入原生示意图`),
        h('label', null, '原稿 PPTX', h('input', { type: 'file', accept: '.pptx', disabled: Boolean(busy), onChange: event => { setFile(event.target.files[0]); reset(); } })),
        h('label', null, '原稿页码', h('input', { type: 'number', min: 1, value: page, disabled: Boolean(busy), onChange: event => { setPage(event.target.value); reset(); } })),
        control('预览原稿页', async () => { reset(); const loaded = await onRead(file, Number(page)); if (loaded) setModel(loaded); }, Boolean(busy) || !file || !validPage)),
        model && h(React.Fragment, null, h('p', null, '拖动框选完整示意图，连线的两端都要选中。'),
          h(VectorPreview, { size: model.size, objects: model.objects, region, onRegion: setRegion })),
        busy && h('p', { role: 'status' }, busy),
        error && h('p', { className: 'gm-error', role: 'alert' }, error),
        h('div', { className: 'gm-actions' }, control('关闭', onClose, Boolean(busy)),
          control('导入选区', async () => { if (await onImport(model.encoded, Number(page), target, region)) onClose(); },
            Boolean(busy) || !model || !selected, { className: 'gm-button gm-primary' })));
    }

    function NativeEvidencePreview({ graphic }) {
      const props = { className: 'gm-edit-object', style: { ...position(graphic.box), fontSize: '1.32cqw' } };
      if (graphic.kind === 'table') return h('div', { ...props, 'aria-label': '原生表格预览' },
        h('table', { className: 'gm-native-table' }, h('thead', null, h('tr', null, graphic.rows[0]?.map((cell, i) => h('th', { key: i }, cell)))),
          h('tbody', null, graphic.rows.slice(1).map((row, i) => h('tr', { key: i }, row.map((cell, j) => h('td', { key: j }, cell)))))));
      const { series } = graphic;
      const categories = series[0]?.labels ?? [];
      if (!categories.length) return h('div', props, '原生图表可在导出的 PPT 中查看');
      const palette = ['#156082', '#c25311', '#268056', '#76569b'];
      const max = Math.max(1, ...series.flatMap(entry => entry.values)) * 1.18;
      return h('div', { ...props, 'aria-label': '原生柱状图预览' }, h('div', { className: 'gm-bar-preview' },
        h('div', { className: 'gm-bar-groups' }, categories.map((label, i) => h('div', { className: 'gm-bar-group', key: i },
          series.map((entry, j) => h('div', { className: 'gm-bar', key: j, style: {
            height: `${Math.max(0, entry.values[i] ?? 0) / max * 100}%`, background: palette[j % palette.length],
          } }, Number.isFinite(entry.values[i]) && h('span', { className: 'gm-bar-value' }, entry.values[i].toFixed(2))))))),
        h('div', { className: 'gm-bar-labels' }, categories.map((label, i) => h('span', { key: i }, label))),
        h('div', { className: 'gm-bar-legend' }, series.map((entry, i) => h('span', { key: i },
          h('i', { className: 'gm-bar-key', style: { background: palette[i % palette.length] } }), entry.title)))));
    }

    function EvidenceImportForm({ target, busy, onImport }) {
      const [file, setFile] = React.useState(null);
      const [sourcePage, setSourcePage] = React.useState('1');
      const [labels, setLabels] = React.useState({ chartTitle: '', tableTitle: '', tableNote: '' });
      const fields = { chartTitle: '图表标题', tableTitle: '表格标题', tableNote: '表格说明' };
      return h('details', { className: 'gm-import-form' }, h('summary', null, '从原稿导入图表'),
        h('div', null,
          h('label', null, '原稿 PPTX', h('input', { type: 'file', accept: '.pptx', disabled: Boolean(busy),
            onChange: event => setFile(event.target.files[0] ?? null) })),
          h('label', null, '原稿页码', h('input', { type: 'number', value: sourcePage, min: 1, max: 9999, disabled: Boolean(busy),
            onChange: event => setSourcePage(event.target.value) })),
          h('details', null, h('summary', null, '图表标题和说明'), h('div', null,
            Object.entries(fields).map(([key, label]) => h('label', { key }, label, h('input', { type: 'text', name: key, maxLength: 100,
              value: labels[key], disabled: Boolean(busy), onChange: event => setLabels({ ...labels, [key]: event.target.value }) }))))),
          control('导入到当前页', () => onImport(file, Number(sourcePage), target, labels),
            Boolean(busy) || !file || !Number.isSafeInteger(Number(sourcePage)) || Number(sourcePage) < 1)));
    }

    function pageRow({ number, topic, detail, selected, busy, onClick, key = number, edited = false, summary }) {
      return control(h(React.Fragment, null,
        h('span', { className: 'gm-page-number' }, number),
        h('span', { className: 'gm-page-label' },
          h('span', { className: 'gm-page-topic' }, topic),
          h('span', { className: edited ? 'gm-caption gm-edited' : 'gm-caption' }, detail),
          summary && h('span', { className: 'gm-page-summary' }, summary))),
      onClick, Boolean(busy), { key, className: 'gm-button gm-row gm-page-row', 'aria-current': selected });
    }

    function DraftEditor({ draft, number, setNumber, changes, setChanges, busy, error, onImport, onReadDiagram, onImportDiagram }) {
      const [role, setRole] = React.useState(null);
      const [typing, setTyping] = React.useState(false);
      const [showDiagramPicker, setShowDiagramPicker] = React.useState(false);
      const page = draft.pages[number - 1];
      const current = changes[number] ?? {};
      const format = current.format ?? 'original';
      const active = role && { ...page.fields[role], ...current.fields?.[role] };

      function update(changeRole, property, value) {
        setChanges(previous => {
          const fields = { ...previous[number]?.fields };
          const edited = { ...fields[changeRole] };
          if (property === 'font' ? value === '' : value === page.fields[changeRole][property]) delete edited[property];
          else edited[property] = value;
          if (Object.keys(edited).length) fields[changeRole] = edited;
          else delete fields[changeRole];
          const next = { ...previous[number], fields };
          return changeSlide(previous, next);
        });
      }

      function changeSlide(previous, patch) {
        const next = { ...previous };
        if (Object.keys(patch.fields ?? {}).length || patch.format) next[number] = patch;
        else delete next[number];
        return next;
      }

      function setFormat(value) {
        setChanges(previous => changeSlide(previous, { ...previous[number], format: value === 'original' ? undefined : value }));
      }

      function clearField() {
        setChanges(previous => {
          const fields = { ...previous[number]?.fields };
          delete fields[role];
          return changeSlide(previous, { ...previous[number], fields });
        });
      }

      function edit(field, original) {
        const delta = current.fields?.[field];
        const value = delta?.text ?? original.text;
        const fonts = delta?.font ? `"${delta.font}"` : `"${original.latin}", "${original.font}"`;
        const props = { key: field, className: 'gm-edit-object', 'data-role': field,
          'aria-label': roles[field], disabled: Boolean(busy),
          style: { ...position(original.box), color: delta?.color ?? original.color,
            fontFamily: `${fonts}, sans-serif`, fontWeight: original.bold ? 700 : 400,
            fontSize: `${original.size / 9.6}cqw` } };
        if (typing && role === field) return h('textarea', { ...props, autoFocus: true, value, maxLength: 1000,
          onChange: event => update(field, 'text', event.target.value), onBlur: () => setTyping(false) });
        return h('button', { ...props, type: 'button', 'aria-pressed': role === field,
          onClick: () => { setRole(field); setTyping(true); } }, value);
      }

      const lines = format === 'original' ? page.citations.text : page.citations.styles[format];
      const cap = page.citations.caption;
      const visualNote = (text, box, style) => h('div', { className: 'gm-edit-object', role: 'note',
        style: { ...position(box), fontFamily: '"Times New Roman", "Microsoft YaHei", sans-serif', ...style } }, text);
      return h('div', { className: 'gm-edit-area' },
        h('nav', { className: 'gm-card gm-page-nav', 'aria-label': '初稿页面' },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '页面'), h('span', null, `${draft.pages.length} 页`)),
          h('div', { className: 'gm-rows' }, draft.pages.map(entry => {
            const change = changes[entry.number];
            return pageRow({
              number: entry.number, topic: change?.fields?.topic?.text ?? entry.fields.topic.text,
              detail: change ? '已修改' : entry.fields.chapter.text, selected: entry.number === number,
              busy, edited: Boolean(change),
              onClick: () => { setNumber(entry.number); setRole(null); setTyping(false); },
            });
          }))),
        h('section', { className: 'gm-card gm-canvas-card', 'aria-label': `第 ${number} 页画布` },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '画布'), h('span', null, `第 ${number} / ${draft.pages.length} 页`)),
          h('div', { className: 'gm-layout-stage gm-edit-stage' },
            h('article', { className: 'gm-paper gm-edit-paper' },
              h('div', { className: 'gm-edit-rule' }),
              page.diagram.length > 0 && h(VectorPreview, { objects: page.diagram, size: [1280, 720], overlay: true }),
              page.picture && h('img', { className: 'gm-edit-object', style: position(page.picture.box), src: page.picture.src, alt: '原图' }),
              page.graphics.map((graphic, index) => h(NativeEvidencePreview, { key: index, graphic })),
              page.labels.map(label => h('div', { key: label.text, className: 'gm-edit-object', role: 'note',
                style: { ...position(label.box), color: label.color, fontWeight: label.bold ? 700 : 400, fontSize: `${label.size / 9.6}cqw` } }, label.text)),
              Object.entries(page.fields).map(([field, original]) => edit(field, original)),
              cap && visualNote(cap.text, cap.box, { color: '#0000cc', fontWeight: 700, fontSize: '2.5cqw' }),
              lines && visualNote(format === 'original' && page.citations.bullets ? lines.split('\n').map(line => `• ${line}`).join('\n') : lines,
                page.citations.box, { fontSize: page.citations.footer ? '1.67cqw' : '1.875cqw' }))),
          h('span', { className: 'gm-caption gm-edit-caption' }, '点击画布上的标题、副标题或正文进行编辑。')),
        h('aside', { className: 'gm-card gm-editor-tools', 'aria-label': '编辑此页' },
          h('h2', null, `编辑第 ${number} 页`),
          active ? h(React.Fragment, null,
            h('span', { className: 'gm-field-name' }, roles[role]),
            h('label', null, '字体', h('select', { value: current.fields?.[role]?.font ?? '', disabled: Boolean(busy),
              onChange: event => update(role, 'font', event.target.value) },
            h('option', { value: '' }, '沿用初稿'), Object.entries(typefaces).map(([font, name]) => h('option', { key: font, value: font }, name)))),
            h('label', null, '文字颜色', h('input', { type: 'color', value: active.color, disabled: Boolean(busy),
              onChange: event => update(role, 'color', event.target.value) })),
            current.fields?.[role] && control('恢复当前字段', clearField, Boolean(busy)))
            : h('span', { className: 'gm-caption' }, '点击页面文字后可调整字体和颜色。'),
          Object.keys(page.citations.styles).length > 0 && h('label', null, '参考文献格式', h('select', { value: format, disabled: Boolean(busy), onChange: event => setFormat(event.target.value) },
            Object.entries(referenceFormats).filter(([key]) => key === 'original' || page.citations.styles[key])
              .map(([key, name]) => h('option', { key, value: key }, name)))),
          !page.picture && !page.graphics.length && !page.diagram.length && h(React.Fragment, null,
            h(EvidenceImportForm, { key: number, target: number, busy, onImport }),
            control('从原稿导入示意图', () => setShowDiagramPicker(true), Boolean(busy))),
          showDiagramPicker && h(DiagramPicker, { target: number, busy, error, onRead: onReadDiagram,
            onImport: onImportDiagram, onClose: () => setShowDiagramPicker(false) })));
    }

    function LayoutStage({ handoff, pageId, setPageId, choices, setChoices, selection, busy, downloaded }) {
      const [figure, setFigure] = React.useState(null);
      const [figureError, setFigureError] = React.useState('');
      const page = handoff.pages.find(page => page.id === pageId) ?? handoff.pages[0];
      const active = choices[page.id];
      const image = active.startsWith('figure-') ? page.image : null;
      React.useEffect(() => {
        setFigure(null);
        setFigureError('');
        if (!image) return;
        const controller = new AbortController();
        let url;
        post({ action: 'preview', selection, file: image.file, version: image.version }, controller.signal, true)
          .then(blob => {
            if (controller.signal.aborted) return;
            url = URL.createObjectURL(blob);
            setFigure(url);
          }).catch(error => { if (!controller.signal.aborted) setFigureError(error.message); });
        return () => { controller.abort(); if (url) URL.revokeObjectURL(url); };
      }, [selection, image]);
      const chosen = page.layouts.find(layout => layout.id === active);
      const suggested = page.layouts.find(layout => layout.id === page.recommended);
      const shownSources = page.visibleSources;
      return h('div', { className: 'gm-deck' },
        h('nav', { className: 'gm-card gm-page-nav', 'aria-label': '进入版式选择的条目' },
          h('div', { className: 'gm-page-heading' }, h('h2', null, '已确认要点'), h('span', null, `${handoff.pages.length} 条`)),
          h('div', { className: 'gm-rows' }, handoff.pages.map((entry, index) => {
            const layout = entry.layouts.find(layout => layout.id === choices[entry.id]);
            return pageRow({
              number: index + 1, topic: entry.topic, detail: layout.label, summary: entry.text,
              selected: entry.id === page.id, busy, key: entry.id, onClick: () => setPageId(entry.id),
            });
          }))),
        h('section', { className: 'gm-card gm-deck-page', 'aria-label': '逐页选择版式' },
          h('div', { className: 'gm-deck-toolbar' },
            h('h2', { className: 'gm-preview-title' }, '版式预览'),
            h('label', { className: 'gm-layout-control' }, '本页版式',
              h('select', { value: active, disabled: Boolean(busy), onChange: event => {
                const layout = event.target.value;
                setChoices(previous => ({ ...previous, [page.id]: layout }));
              } }, page.layouts.map(layout => h('option', { key: layout.id, value: layout.id }, layout.label))))),
          h('p', { className: 'gm-recommendation' }, h('strong', null, `推荐 ${suggested.label}`), ` · ${page.reason}`),
          h('div', { className: 'gm-layout-stage', 'aria-label': `版式预览：${chosen.label}` },
            h('article', { className: 'gm-paper' },
              h('div', { className: 'gm-paper-title' }, page.chapter),
              h('div', { className: `gm-paper-body ${active === 'evidence' ? 'gm-evidence-layout' : `gm-${active}`}` },
                h('div', null, h('div', { className: 'gm-paper-topic' }, page.topic),
                  !image && h('div', { className: 'gm-paper-point' }, page.text)),
                image && h('div', { className: 'gm-paper-figure' }, figure
                  ? h('img', { src: figure, alt: image.relative }) : h('span', null, figureError || '正在读取原图')),
                image && h('div', { className: 'gm-paper-point' }, page.text),
                active === 'evidence' && h('div', { className: 'gm-paper-evidence' },
                  h('div', { className: 'gm-paper-topic', style: { fontSize: '2.55cqw' } }, '资料出处'),
                  h('ul', null, shownSources.slice(0, 4).map((source, index) => h('li', { key: index }, source)),
                    shownSources.length > 4 && h('li', null, '其余出处见演讲者备注')))))),
          image && h('span', { className: 'gm-caption' }, `插入原图 ${image.relative}`),
          h('span', { className: 'gm-download-status', role: 'status' }, downloaded ? '初稿已生成，请在浏览器下载列表中打开。' : '')
        ));
    }

    function ReviewMap({ review, busy, update, openEvidence, evidence, preview, draftItem, setDraftItem }) {
      const [selected, setSelected] = React.useState(review.items[0]?.id);
      const [answer, setAnswer] = React.useState('');
      const drag = React.useRef(null);
      const current = review.items.find(item => item.id === selected) ?? review.items[0];
      const approved = review.items.filter(item => item.status === 'accepted').length;
      const sources = new Map(review.sources.map(source => [source.id, source]));
      return h(React.Fragment, null,
        review.question && h('section', { className: 'gm-card gm-question', 'aria-label': 'AI 追问' },
          h('h2', null, 'AI 追问'), h('p', { className: 'gm-question-text' }, review.question.text),
          h('p', { className: 'gm-question-note' }, review.question.recommendation),
          h('div', { className: 'gm-actions' }, review.question.sources.map(id => {
            const source = sources.get(id);
            return control(source.label, () => openEvidence(source), Boolean(busy), { key: id });
          })),
          h('label', { className: 'gm-transcription' }, '回答', h('textarea', { value: answer, maxLength: 4000, onChange: event => setAnswer(event.target.value) })),
          control('提交回答', async () => { if (await update('answer', { text: answer })) setAnswer(''); },
            Boolean(busy) || !answer.trim(), { className: 'gm-button gm-primary' })),
        h('div', { className: 'gm-review' },
          h('section', { className: 'gm-graph', 'aria-label': '汇报要点导图' },
            h('div', { className: 'gm-graph-head' },
              h('h2', null, '导图要点'),
              h('div', { className: 'gm-root', role: 'status' }, `${approved} / ${review.items.length} 项已确认`)),
            h('div', { className: 'gm-branches' }, review.items.map((item, index) => {
              const active = current?.id === item.id;
              const text = draftItem?.id === item.id ? draftItem.text : item.text;
              const dirty = text !== item.text;
              const locked = Boolean(busy) || dirty;
              const label = branchLabels[item.branch];
              const move = target => update('move', { item: item.id, target });
              return h('article', { className: 'gm-node', 'aria-current': active, key: item.id,
                onDragOver: event => { if (drag.current && !busy) event.preventDefault(); },
                onDrop: event => {
                  event.preventDefault();
                  const source = drag.current;
                  drag.current = null;
                  if (source && source !== item.id && !busy) void update('move', { item: source, target: item.id });
                } },
                h('div', { className: 'gm-node-head' }, h('span', null,
                  h('span', { className: 'gm-handle', draggable: !busy && !draftItem, title: '拖动调整汇报顺序', 'aria-hidden': true,
                    onDragStart: event => { drag.current = item.id; event.dataTransfer.setData('text/plain', item.id); },
                    onDragEnd: () => { drag.current = null; } }, '⠿ '), label),
                  h('span', { className: 'gm-pill', 'data-status': item.status }, statusLabels[item.status])),
                active ? h(React.Fragment, null,
                  h('textarea', { 'aria-label': `${label}措辞`, maxLength: 1000, value: text,
                    onChange: event => {
                      const updated = event.target.value;
                      setDraftItem(updated === item.text ? null : { id: item.id, text: updated });
                    } }),
                  h('div', { className: 'gm-actions' },
                    dirty && control('保存修改', async () => { if (await update('edit', { item: item.id, text })) setDraftItem(null); }, Boolean(busy) || !text.trim()),
                    control('上移', () => move(review.items[index - 1].id), locked || index === 0),
                    control('下移', () => move(review.items[index + 1].id), locked || index === review.items.length - 1),
                    control('不纳入', () => update('confirm', { item: item.id, status: 'excluded' }), locked || item.status === 'excluded'),
                    control('确认纳入', () => update('confirm', { item: item.id, status: 'accepted' }), locked || item.status === 'accepted', { className: 'gm-button gm-primary' })))
                  : control(item.text, () => { setDraftItem(null); setSelected(item.id); openEvidence(null); }, Boolean(busy || draftItem), { className: 'gm-node-title' }));
            }))),
          h('aside', { className: 'gm-card gm-evidence' }, h('h2', null, '原材料证据'),
            h('div', { className: 'gm-rows' }, current?.sources.map(id => {
              const source = sources.get(id);
              return control(`${source.relative ? source.relative + ' · ' : ''}${source.label}`,
                () => openEvidence(source), Boolean(busy), { key: id, className: 'gm-button gm-row' });
            })),
            evidence && h('div', { className: 'gm-detail' }, h('h3', null, evidence.label),
              evidence.text && h('div', { className: 'gm-anchor-body' }, evidence.text),
              preview && h('img', { className: 'gm-preview gm-preview-small', src: preview, alt: evidence.label })))));
    }

    function Materials() {
      const [group, setGroup] = React.useState(null);
      const [file, setFile] = React.useState(null);
      const [document, setDocument] = React.useState(null);
      const [anchor, setAnchor] = React.useState(null);
      const [preview, setPreview] = React.useState(null);
      const [read, setRead] = React.useState([]);
      const [predefined, setPredefined] = React.useState(false);
      const [transcriptions, setTranscriptions] = React.useState({});
      const [review, setReview] = React.useState(null);
      const [evidence, setEvidence] = React.useState(null);
      const [draftItem, setDraftItem] = React.useState(null);
      const [handoff, setHandoff] = React.useState(null);
      const [layoutPageId, setLayoutPageId] = React.useState(null);
      const [choices, setChoices] = React.useState({});
      const [generated, setGenerated] = React.useState(null);
      const [editDraft, setEditDraft] = React.useState(null);
      const [editPageNumber, setEditPageNumber] = React.useState(1);
      const [changes, setChanges] = React.useState({});
      const [editedExported, setEditedExported] = React.useState(false);
      const [stage, setStage] = React.useState('materials');
      const [busy, setBusy] = React.useState('');
      const [error, setError] = React.useState('');
      const active = React.useRef(null);
      const draftPicker = React.useRef(null);
      const hasEdits = Boolean(editDraft && (editDraft.imported || Object.keys(changes).length));
      const hasUnexportedEdits = hasEdits && !editedExported;
      const draftMatches = Boolean(generated && handoff && generated.revision === review?.revision &&
        handoff.pages.length === generated.pageIds.length &&
        handoff.pages.every((page, index) => generated.pageIds[index] === page.id && generated.layouts[page.id] === choices[page.id]));
      const oldDraft = !draftMatches || editDraft?.file !== generated?.file;
      React.useEffect(() => () => active.current?.abort(), []);
      React.useEffect(() => {
        const controller = new AbortController();
        post({ action: 'materials/default' }, controller.signal)
          .then(result => { if (!controller.signal.aborted) setPredefined(result.available); })
          .catch(() => {});
        return () => controller.abort();
      }, []);
      React.useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

      async function operate(message, operation) {
        active.current?.abort();
        const controller = new AbortController();
        active.current = controller;
        setBusy(message);
        setError('');
        try {
          return await operation(controller.signal);
        } catch (failure) {
          if (!controller.signal.aborted) setError(failure.message);
        } finally {
          if (!controller.signal.aborted) setBusy('');
        }
      }

      function pick(configured = false) {
        if (hasUnexportedEdits) {
          setError('当前微调稿有未导出的修改。请先导出，再更换材料文件夹。');
          return;
        }
        return operate(configured ? '正在导入指定材料' : '请选择本周材料文件夹', async signal => {
          const selection = await post({ action: 'pick', configured }, signal);
          if (signal.aborted || selection.cancelled) return;
          setGroup(selection);
          setFile(null);
          setDocument(null);
          setPreview(null);
          setAnchor(null);
          setRead([]);
          setTranscriptions({});
          setDraftItem(null);
          setHandoff(null);
          setLayoutPageId(null);
          setChoices({});
          setGenerated(null);
          setEditDraft(null);
          setEditPageNumber(1);
          setChanges({});
          setEditedExported(false);
          setStage('materials');
          setReview(null);
          const saved = await post({ action: 'review/load', selection: selection.selection }, signal);
          if (!signal.aborted) setReview(saved.review);
        });
      }

      async function reviewAction(action, body = {}) {
        let success = false;
        await operate(action === 'start' || action === 'answer' ? 'AI 正在梳理本周材料' : '正在保存要点', async signal => {
          const result = await post({ action: `review/${action}`, selection: group.selection, revision: review?.revision, ...body }, signal);
          if (signal.aborted) return;
          if (action === 'handoff') {
            setHandoff(result.review);
            setChoices(previous => Object.fromEntries(result.review.pages.map(page => [page.id,
              page.layouts.some(layout => layout.id === previous[page.id]) ? previous[page.id] : page.recommended])));
            setLayoutPageId(previous => result.review.pages.some(page => page.id === previous) ? previous : result.review.pages[0].id);
            setStage('layouts');
          } else {
            setReview(result.review);
            if (action === 'start') {
              setEvidence(null);
              setPreview(null);
              setStage('review');
            }
          }
          success = true;
        });
        return success;
      }

      function generateDraft() {
        if (hasUnexportedEdits) {
          setError('旧稿有未导出的修改。请先导出旧稿，再生成初稿。');
          return;
        }
        return operate('正在用课题组模板生成初稿', async signal => {
          const blob = await post({ action: 'deck/build', selection: group.selection, revision: review.revision,
            layouts: choices }, signal, true);
          if (signal.aborted) return;
          download(blob, '组会PPT初稿.pptx');
          setGenerated({ file: blob, revision: review.revision, layouts: choices, pageIds: handoff.pages.map(page => page.id) });
        });
      }

      function openDraft(file, returnStage, pageIds = null) {
        if (hasUnexportedEdits && editDraft.file !== file) {
          setError('当前微调稿有未导出的修改。请先导出，再打开另一份初稿。');
          return;
        }
        return operate('正在读取 PPT 初稿', async signal => {
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的工作台 PPT 初稿。');
          if (editDraft?.file !== file) {
            const encoded = await encodeDraft(file);
            if (signal.aborted) return;
            const result = await post({ action: 'deck/inspect', draft: encoded }, signal);
            if (signal.aborted) return;
            setEditDraft({ ...result, file, encoded, returnStage, pageIds });
            setChanges({});
            setEditedExported(false);
          }
          const selectedPage = pageIds?.indexOf(layoutPageId) ?? -1;
          setEditPageNumber(selectedPage < 0 ? 1 : selectedPage + 1);
          setStage('edit');
        });
      }

      function resumeOldDraft() {
        setEditDraft(previous => ({ ...previous, returnStage: 'layouts' }));
        setError('');
        setStage('edit');
      }

      function leaveEditor() {
        if (editDraft.returnStage === 'layouts') {
          const pageId = editDraft.pageIds?.[editPageNumber - 1];
          if (handoff?.pages.some(page => page.id === pageId)) setLayoutPageId(pageId);
        }
        setError('');
        setStage(editDraft.returnStage);
      }

      function exportEdits() {
        return operate('正在导出微调后的 PPT', async signal => {
          const blob = Object.keys(changes).length ? await post({ action: 'deck/edit', draft: editDraft.encoded, changes }, signal, true) : editDraft.imported;
          if (signal.aborted) return;
          download(blob, '组会PPT微调稿.pptx');
          setEditedExported(true);
        });
      }

      function importEvidence(file, sourcePage, targetPage, labels) {
        return operate('正在导入原生图表和数据工作簿', async signal => {
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的原稿 PPTX。');
          const source = await encodeDraft(file);
          if (signal.aborted) return;
          const merged = await post({ action: 'deck/import-evidence', draft: editDraft.encoded,
            source, sourcePage, targetPage, labels }, signal, true);
          return storeMergedDraft(merged, signal);
        });
      }

      async function storeMergedDraft(merged, signal) {
        const encoded = await encodeDraft(merged);
        if (signal.aborted) return false;
        const result = await post({ action: 'deck/inspect', draft: encoded }, signal);
        if (signal.aborted) return false;
        setEditDraft({ ...editDraft, ...result, encoded, imported: merged });
        setEditedExported(false);
        return true;
      }

      function readDiagram(file, sourcePage) {
        return operate('正在读取原稿页', async signal => {
          if (file.size > 26 * 1024 * 1024) throw new Error('请选择不超过 26 MB 的原稿 PPTX。');
          const encoded = await encodeDraft(file);
          if (signal.aborted) return;
          const preview = await post({ action: 'deck/inspect-diagram', source: encoded, sourcePage }, signal);
          if (!signal.aborted) return { ...preview, encoded };
        });
      }

      function importDiagram(source, sourcePage, targetPage, region) {
        return operate('正在导入原生形状和连线', async signal => {
          const merged = await post({ action: 'deck/import-diagram', draft: editDraft.encoded,
            source, sourcePage, targetPage, region }, signal, true);
          return storeMergedDraft(merged, signal);
        });
      }

      function stripSources() {
        return operate('正在移除全稿来源', async signal => {
          const merged = await post({ action: 'deck/strip-sources', draft: editDraft.encoded }, signal, true);
          if (await storeMergedDraft(merged, signal)) setChanges(previous => Object.fromEntries(
            Object.entries(previous).filter(([, patch]) => Object.keys(patch.fields ?? {}).length)
              .map(([page, patch]) => [page, { fields: patch.fields }])));
        });
      }

      function openEvidence(source) {
        setEvidence(source);
        setPreview(null);
        if (!source?.file || (!source.page && source.kind !== 'image')) return;
        return operate('正在查看原材料', async signal => {
          const blob = await post({ action: 'preview', selection: group.selection, file: source.file, page: source.page,
            version: source.version }, signal, true);
          if (!signal.aborted) setPreview(URL.createObjectURL(blob));
        });
      }

      function openFile(entry) {
        setFile(entry);
        setDocument(null);
        setAnchor(null);
        setPreview(null);
        return operate('正在读取材料', async signal => {
          const request = { selection: group.selection, file: entry.id };
          const result = await post({ ...request, action: 'read' }, signal);
          if (signal.aborted) return;
          setDocument(result);
          setRead(previous => previous.includes(entry.id) ? previous : [...previous, entry.id]);
          if (/^(png|jpe?g|webp)$/.test(entry.extension)) {
            const blob = await post({ ...request, action: 'preview', version: result.version }, signal, true);
            if (!signal.aborted) setPreview(URL.createObjectURL(blob));
          }
        });
      }

      function openAnchor(source) {
        setAnchor(source);
        setPreview(null);
        if (!source.page) return;
        return operate('正在打开 PDF 原页', async signal => {
          const blob = await post({
            action: 'preview', selection: group.selection, file: file.id,
            page: source.page, version: document.version,
          }, signal, true);
          if (!signal.aborted) setPreview(URL.createObjectURL(blob));
        });
      }

      function transcriptionKey(source) {
        return `${file.id}:${document.version}:${source.id}`;
      }

      return h('main', { className: 'gm-materials', 'data-stage': stage },
        h('style', null, css),
        h('header', { className: 'gm-head' },
          h('div', null, h('h1', null, '组会 PPT 工作台'), h('p', null, { materials: '本周材料', review: '梳理与确认要点', layouts: '选择版式', edit: '手动微调' }[stage])),
          h('div', { className: 'gm-actions' },
            stage === 'materials' && control('选择材料文件夹', () => pick(), Boolean(busy), { className: group || predefined ? 'gm-button' : 'gm-button gm-primary' }),
            stage === 'materials' && predefined && !group && control('导入指定材料', () => pick(true), Boolean(busy), { className: 'gm-button gm-primary' }),
            stage === 'materials' && h('input', { ref: draftPicker, type: 'file', accept: '.pptx', hidden: true, 'aria-label': '选取工作台初稿', onChange: event => {
              const chosen = event.target.files[0];
              event.target.value = '';
              if (chosen) void openDraft(chosen, 'materials');
            } }),
            stage === 'materials' && control('打开 PPT 初稿', () => draftPicker.current.click(), Boolean(busy)),
            stage === 'materials' && editDraft && control('继续微调', () => setStage('edit'), Boolean(busy)),
            stage === 'materials' && group && control(review ? '继续确认要点' : 'AI 梳理本周材料',
              () => reviewAction('start', { transcriptions }), Boolean(busy), { className: 'gm-button gm-primary' }),
            stage === 'review' && control('查看本周材料', () => { setDraftItem(null); setAnchor(null); setPreview(null); setStage('materials'); }, Boolean(busy || draftItem)),
            stage === 'review' && control('进入版式选择', () => reviewAction('handoff'), Boolean(busy || draftItem) || !review.items.some(item => item.status === 'accepted'), { className: 'gm-button gm-primary' }),
            stage === 'layouts' && control('返回导图', () => { setPreview(null); setStage('review'); }, Boolean(busy)),
            stage === 'layouts' && !draftMatches && control(generated ? '重新生成初稿' : '生成 PPT 初稿',
              generateDraft, Boolean(busy) || hasUnexportedEdits, { className: 'gm-button gm-primary' }),
            stage === 'layouts' && draftMatches &&
              control('下载初稿', () => download(generated.file, '组会PPT初稿.pptx'), Boolean(busy)),
            stage === 'layouts' && draftMatches && (!hasUnexportedEdits || !oldDraft) &&
              control('手动微调', () => openDraft(generated.file, 'layouts', generated.pageIds), Boolean(busy), { className: 'gm-button gm-primary' }),
            stage === 'edit' && control('返回', leaveEditor, Boolean(busy)),
            stage === 'edit' && editDraft.pages.some(page => page.citations.text || Object.keys(page.citations.styles).length) &&
              control('移除全稿来源', stripSources, Boolean(busy)),
            stage === 'edit' && control('导出可编辑 PPT', exportEdits, Boolean(busy) || !hasEdits,
              { className: 'gm-button gm-primary' }))),
        h('div', { className: 'gm-notice', role: 'status' }, busy),
        error && h('p', { className: 'gm-error', role: 'alert' }, error),
        stage === 'review' && h(ReviewMap, { review, busy, update: reviewAction, openEvidence, evidence, preview, draftItem, setDraftItem }),
        stage === 'layouts' && (generated && !draftMatches || hasUnexportedEdits && oldDraft) &&
          h('section', { className: 'gm-card gm-draft-status', 'aria-label': '初稿状态' },
            h('strong', { role: 'status' }, generated && !draftMatches ? '选版已更新，需重新生成初稿。' : '现有微调稿有未导出的修改。'),
            hasUnexportedEdits && h('p', null, '请先导出旧稿，再生成初稿。旧稿的修改保留在导出的文件中。'),
            !hasUnexportedEdits && editedExported && h('p', null, '旧稿已发起下载。确认下载完成后，可重新生成初稿。'),
            editDraft && h('div', { className: 'gm-actions' },
              control('继续微调旧稿', resumeOldDraft, Boolean(busy)),
              hasUnexportedEdits && control('导出旧稿', exportEdits, Boolean(busy), { className: 'gm-button gm-primary' }))),
        stage === 'layouts' && h(LayoutStage, { handoff, pageId: layoutPageId, setPageId: setLayoutPageId,
          choices, setChoices, selection: group.selection, busy, downloaded: draftMatches }),
        stage === 'edit' && h(DraftEditor, { draft: editDraft, number: editPageNumber, setNumber: setEditPageNumber,
          changes, busy, error, onImport: importEvidence,
          onReadDiagram: readDiagram, onImportDiagram: importDiagram, setChanges: update => {
          setEditedExported(false);
          setChanges(update);
        } }),
        stage === 'edit' && editedExported && h('p', { className: 'gm-edit-caption', role: 'status' }, '微调稿已导出，请在浏览器下载列表中打开。'),
        stage === 'materials' && h('div', { className: 'gm-workspace', 'data-empty': !group },
          h('section', { className: group ? 'gm-card' : 'gm-card gm-import-empty' },
            h('h2', null, group ? group.folder : '导入本周材料'),
            group && h('p', { className: 'gm-material-count' }, `${group.files.length} 份材料`),
            group ? h('div', { className: 'gm-rows' }, group.files.map(entry =>
              h('button', {
                key: entry.id, className: 'gm-button gm-row gm-material-file', type: 'button',
                'aria-current': file?.id === entry.id, disabled: !entry.supported || Boolean(busy),
                onClick: () => openFile(entry),
              }, h('span', { className: 'gm-file-type', 'aria-hidden': true }, entry.extension.toUpperCase() || '文件'),
              h('span', { className: 'gm-file-name' }, entry.relative),
              h('span', { className: 'gm-file-status', 'data-read': read.includes(entry.id) },
                !entry.supported ? '暂不支持' : read.includes(entry.id) ? '已读取' : '可读取'))))
              : h('p', null, '选择包含实验图、笔记、Word 或 PDF 的文件夹。'),
            group?.files.length === 0 && h('p', null, '所选文件夹没有材料。')),
          group && h('section', { className: 'gm-card' }, h('h2', null, file?.relative ?? '材料定位'),
            !file && h('p', null, '选择一份材料，查看原段落、表格位置或 PDF 页码。'),
            document && h('div', { className: 'gm-rows' }, document.anchors.map(source =>
              h('button', { key: source.id, type: 'button', className: 'gm-button gm-row',
                'aria-current': anchor?.id === source.id, disabled: Boolean(busy), onClick: () => openAnchor(source),
              }, source.label, h('span', { className: 'gm-caption' }, source.status === 'needs-transcription'
                ? transcriptions[transcriptionKey(source)]?.trim() ? '无文字层 · 已补录' : '无文字层 · 待补录'
                : source.text.slice(0, 110))))),
            anchor && h('div', { className: 'gm-detail' }, h('h3', null, anchor.label),
              anchor.status === 'needs-transcription'
                ? h('label', { className: 'gm-transcription' }, '手工补录', h('textarea', {
                  rows: 3, maxLength: 4000, value: transcriptions[transcriptionKey(anchor)] ?? '',
                  onChange: event => {
                    const value = event.target.value;
                    setTranscriptions(previous => ({ ...previous, [transcriptionKey(anchor)]: value }));
                  },
                })) : h('div', { className: 'gm-anchor-body' }, anchor.text)),
            preview && h('img', { className: 'gm-preview', src: preview, alt: anchor?.label ?? file.relative }))));
    }

    const icon = () => h('span', { 'aria-hidden': true }, '▤');
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.register({ name: 'main', key: id }, Materials);
        ctx.slots.register({ name: 'sidebar.panellist', id, order: 50, label: '组会 PPT 工作台' }, icon);
      },
    };
  },
});
