"""Inspect and patch the native shapes in a workbench draft."""
import base64
from copy import deepcopy
from io import BytesIO
import json
import posixpath
import re
import sys
from zipfile import BadZipFile, ZipFile

from lxml import etree as ET
from PIL import Image

from deck import DeckError, EMU_PER_PIXEL, NS, PRESENTATION, estimated_lines, original_slides, related_part, tag
from evidence_deck import inspect_graphics
from diagram_deck import inspect_imported_diagrams

ROLES = {"chapter": "章节标题", "topic": "主题", "body": "已确认要点"}
FONTS = {"Microsoft YaHei", "SimSun", "SimHei", "DengXian", "Arial", "Times New Roman"}
CITATIONS = {"original", "numeric", "parenthetical"}
TEXT_PART = "p:txBody"
FOOTER_BOX = [58, 651, 1164, 54]
SHAPES = "p:cSld/p:spTree"
MAX_DECK_SIZE = 26 * 1024 * 1024


def sub(parent, qname, **attrs):
    return ET.SubElement(parent, tag(qname), **attrs)


def safe_xml(deck, path):
    parser = ET.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    return ET.fromstring(deck.read(path), parser)


def check_draft(deck):
    members = deck.infolist()
    if (len(members) > 1500 or len({f.filename for f in members}) != len(members)
            or sum(f.file_size for f in members) > 180 * 1024 * 1024
            or any("vbaproject" in f.filename.lower() for f in members)):
        raise DeckError("仅支持工作台生成的常规 PPTX 初稿。")
    presentation = safe_xml(deck, PRESENTATION)
    size = presentation.find("p:sldSz", NS)
    if size is None or (size.get("cx"), size.get("cy")) != ("12192000", "6858000"):
        raise DeckError("请选择使用课题组模板生成的组会 PPT 初稿。")
    slides = original_slides(deck, presentation)
    if not 1 <= len(slides) <= 30:
        raise DeckError("工作台可微调 1 到 30 页的组会 PPT 初稿。")
    return slides


def named_shapes(slide):
    return {node.find("p:nvSpPr/p:cNvPr", NS).get("name"): node
            for node in slide.findall(f"{SHAPES}/p:sp", NS)}


def shape_text(shape):
    return "\n".join(
        "".join(run.text or "" for run in paragraph.findall(".//a:t", NS))
        for paragraph in shape.findall(f"{TEXT_PART}/a:p", NS)
    )


def shape_box(shape):
    position = shape.find("p:spPr/a:xfrm", NS)
    origin = position.find("a:off", NS)
    size = position.find("a:ext", NS)
    return [round(int(value) / EMU_PER_PIXEL, 3)
            for value in [origin.get("x"), origin.get("y"), size.get("cx"), size.get("cy")]]


def shape_style(shape, role):
    run = shape.find(f"{TEXT_PART}/a:p/a:r/a:rPr", NS)
    latin = run.find("a:latin", NS)
    ea = run.find("a:ea", NS)
    color = run.find("a:solidFill/a:srgbClr", NS)
    return {
        "font": ea.get("typeface") if ea is not None else "Microsoft YaHei",
        "latin": latin.get("typeface") if latin is not None else "Microsoft YaHei",
        "color": "#" + (color.get("val") if color is not None else "000000"),
        "size": float(run.get("sz", "2400")) / 100,
        "bold": role == "chapter" or run.get("b") == "1",
    }


def read_notes(deck, part):
    notes_path = related_part(deck, part, "notesSlide")
    notes = safe_xml(deck, notes_path)
    for node in notes.findall(f"{SHAPES}/p:sp", NS):
        body = node.find("p:nvSpPr/p:nvPr/p:ph", NS)
        if body is not None and body.get("type") == "body":
            lines = shape_text(node).splitlines()
            if lines and lines[0] == "资料出处":
                return lines[1:]
    return []


def citation_styles(references, footer):
    text_refs = [ref for ref in references if not ref.endswith(" · 原图")]
    references = text_refs or references
    capped = references[:4]
    labels = []
    parenthetical = []
    for ref in capped:
        if " · " in ref:
            filename, *location = ref.split(" · ")
            short_name = posixpath.splitext(posixpath.basename(filename))[0]
            labels.append(f"{filename}，{location[-1]}")
            parenthetical.append(f"（{short_name}，{location[-1]}）")
        else:
            labels.append(ref)
            parenthetical.append(f"（{ref}）")
    omitted = ["其余出处见演讲者备注"] if len(references) > len(capped) else []
    numeric = [f"[{index}] {ref}" for index, ref in enumerate(labels, 1)] + omitted
    parenthetical += omitted
    return {"numeric": "    ".join(numeric) if footer else "\n".join(numeric),
            "parenthetical": "    ".join(parenthetical) if footer else "\n".join(parenthetical)}


def preview_picture(deck, slide, part):
    picture = slide.find(f"{SHAPES}/p:pic", NS)
    if picture is None:
        return None
    member = related_part(deck, part, "image")
    with Image.open(BytesIO(deck.read(member))) as original:
        original.thumbnail((960, 540))
        buffer = BytesIO()
        original.save(buffer, format="PNG")
    return {"box": shape_box(picture), "src": "data:image/png;base64," + base64.b64encode(buffer.getvalue()).decode()}


def inspect_page(deck, part, slide, shapes, number, preview=True):
    if any(name not in shapes for name in ROLES.values()):
        raise DeckError(f"第 {number} 页缺少工作台初稿的原生文字框。")
    editor = {role: {"text": shape_text(shapes[name]), "box": shape_box(shapes[name]),
                     **shape_style(shapes[name], role)} for role, name in ROLES.items()}
    original = shapes.get("出处", shapes.get("参考文献"))
    caption = shapes.get("出处标题")
    references = read_notes(deck, part)
    footer = "出处" not in shapes
    display = {"text": shape_text(original) if original is not None else "",
               "box": shape_box(original) if original is not None and not footer else FOOTER_BOX,
               "bullets": original is not None and original.find(f"{TEXT_PART}/a:p/a:pPr/a:buChar", NS) is not None,
               "caption": {"text": shape_text(caption), "box": shape_box(caption)} if caption is not None else None,
               "footer": footer, "styles": citation_styles(references, footer) if references else {}}
    labels = []
    if preview:
        for name in ["原图标题", "原表标题", "原表说明"]:
            if name in shapes:
                label = shapes[name]
                labels.append({"text": shape_text(label), "box": shape_box(label), **shape_style(label, name)})
    return {"number": number, "fields": editor, "citations": display, "labels": labels,
            "graphics": inspect_graphics(deck, part, slide) if preview else [],
            "diagram": inspect_imported_diagrams(slide) if preview else [],
            "picture": preview_picture(deck, slide, part) if preview else None}


def update_lines(shape, content, plain=False):
    body = shape.find(TEXT_PART, NS)
    paragraphs = body.findall("a:p", NS)
    template = paragraphs[0]
    for line in paragraphs:
        body.remove(line)
    for text in content.split("\n"):
        paragraph = deepcopy(template)
        for child in paragraph:
            if child.tag not in {tag("a:pPr"), tag("a:r"), tag("a:endParaRPr")}:
                paragraph.remove(child)
        run = paragraph.find("a:r", NS)
        for extra in paragraph.findall("a:r", NS)[1:]:
            paragraph.remove(extra)
        run.find("a:t", NS).text = text
        if plain:
            properties = paragraph.find("a:pPr", NS)
            for attribute in ["marL", "indent"]:
                properties.attrib.pop(attribute, None)
            for child in list(properties):
                if ET.QName(child).localname.startswith("bu"):
                    properties.remove(child)
            sub(properties, "a:buNone")
        body.append(paragraph)


def set_style(shape, font, color):
    for style in shape.findall(".//a:rPr", NS) + shape.findall(".//a:endParaRPr", NS):
        if font:
            for script in ["latin", "ea"]:
                node = style.find(f"a:{script}", NS)
                if node is None:
                    node = sub(style, f"a:{script}")
                node.set("typeface", font)
        if color:
            fill = style.find("a:solidFill", NS)
            if fill is None:
                fill = ET.Element(tag("a:solidFill"))
                style.insert(0, fill)
            fill.clear()
            sub(fill, "a:srgbClr", val=color[1:].upper())


def validate_fit(role, style, content, number, footer):
    x, y, width, height = style["box"]
    count = estimated_lines(content, width, style["size"])
    if role != "body":
        too_long = count > 1
    else:
        if footer:
            height = min(height, FOOTER_BOX[1] - y - 9)
        too_long = count * style["size"] * 1.82 > height
    if too_long:
        raise DeckError(f"第 {number} 页的{ROLES[role]}超出当前文本框，请缩短文字。")


def patch_slide(slide, shapes, page, changes):
    fields, format_id = changes.get("fields", {}), changes.get("format", "original")
    if (not isinstance(fields, dict) or fields.keys() - ROLES.keys() or format_id not in CITATIONS
            or changes.keys() - {"fields", "format"}):
        raise DeckError("请选择有效的字段和参考文献格式。")
    citation_text = page["citations"]["styles"].get(format_id)
    if format_id != "original" and not citation_text:
        raise DeckError("该页没有可以排版的原材料出处。")
    footer = bool(citation_text and page["citations"]["footer"])
    number = page["number"]
    for role, style in page["fields"].items():
        update = fields.get(role, {})
        if not isinstance(update, dict) or update.keys() - {"text", "font", "color"}:
            raise DeckError("无效的文本微调。")
        text, font, color = update.get("text", style["text"]), update.get("font"), update.get("color")
        if (not isinstance(text, str) or not text.strip() or len(text) > 1000
                or any(ord(c) < 32 and c not in "\n\t" for c in text)
                or (font is not None and font not in FONTS)
                or (color is not None and not re.fullmatch(r"#[\da-fA-F]{6}", color))):
            raise DeckError("请输入有效的文字、字体或颜色。")
        if update or (footer and role == "body"):
            validate_fit(role, style, text, number, footer)
        shape = shapes[ROLES[role]]
        if text != style["text"]:
            update_lines(shape, text)
        if font or color:
            set_style(shape, font, color)
        if footer and role == "body":
            _, y, _, height = style["box"]
            if y + height > FOOTER_BOX[1] - 9:
                ext = shape.find("p:spPr/a:xfrm/a:ext", NS)
                ext.set("cy", str(round((FOOTER_BOX[1] - 9 - y) * EMU_PER_PIXEL)))
    if citation_text:
        citation = shapes.get("出处", shapes.get("参考文献"))
        width, height = page["citations"]["box"][2:]
        size = 16 if footer else 18
        if estimated_lines(citation_text, width, size) * size * 1.85 > height:
            raise DeckError(f"第 {number} 页的出处超出当前参考文献位。")
        if citation is None:
            from deck import text_box
            from xml.etree import ElementTree as std_xml
            holding = std_xml.Element("holding")
            tree = slide.find(SHAPES, NS)
            shape_ids = [int(node.get("id")) for node in tree.findall(".//p:cNvPr", NS)]
            text_box(holding, max(shape_ids) + 1, "参考文献", FOOTER_BOX, [citation_text], size=size)
            tree.append(ET.fromstring(std_xml.tostring(holding[0])))
        else:
            update_lines(citation, citation_text, plain=True)
    return ET.tostring(slide, encoding="utf-8", xml_declaration=True)


def process(payload):
    raw = base64.b64decode(payload["draft"], validate=True)
    if len(raw) > MAX_DECK_SIZE:
        raise DeckError("PPT 初稿超过 26 MB。")
    with ZipFile(BytesIO(raw)) as draft:
        order = check_draft(draft)
        changes = payload.get("changes")
        if changes is not None and (not isinstance(changes, dict) or not changes
                                    or changes.keys() - {str(n) for n in range(1, len(order) + 1)}):
            raise DeckError("微调的页码不属于当前初稿。")
        manifest, patches = [], {}
        for number, part in enumerate(order, 1):
            if changes is not None and str(number) not in changes:
                continue
            slide = safe_xml(draft, part)
            shapes = named_shapes(slide)
            page = inspect_page(draft, part, slide, shapes, number, preview=changes is None)
            if changes is None:
                manifest.append(page)
            else:
                patches[part] = patch_slide(slide, shapes, page, changes[str(number)])
        if changes is None:
            return {"pages": manifest}
        output = BytesIO()
        with ZipFile(output, "w") as edited:
            for member in draft.infolist():
                part = member.filename
                data = patches[part] if part in patches else draft.read(member)
                edited.writestr(member, data)
        return {"pptx": base64.b64encode(output.getvalue()).decode()}


if __name__ == "__main__":
    try:
        response = process(json.load(sys.stdin))
    except DeckError as error:
        response = {"error": str(error)}
    except (ValueError, BadZipFile, KeyError, TypeError, AttributeError, OSError, ET.XMLSyntaxError):
        response = {"error": "无法识别该 PPTX，请选择工作台生成的课题组初稿。"}
    print(json.dumps(response, ensure_ascii=False))
