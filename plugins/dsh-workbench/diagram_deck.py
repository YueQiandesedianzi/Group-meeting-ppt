"""Import editable vector groups without losing native connector endpoints."""
import base64
from copy import deepcopy
from io import BytesIO
import json
import math
import sys
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile

from lxml import etree as ET

from deck import DeckError, NS, PRESENTATION, original_slides, related_part, tag, to_emu
from evidence_deck import parse, xml

TREE = "p:cSld/p:spTree"
MARKER = "DSH 原生示意图"
SHAPES = {tag(f"p:{name}") for name in ("sp", "cxnSp", "grpSp")}
SOURCE_NAMES = {"出处", "出处标题", "参考文献"}
MAX_BYTES = 26 * 1024 * 1024


def children(root, pattern):
    return root.findall(pattern, NS)


def node(parent, element, **attrs):
    return ET.SubElement(parent, tag(element), **attrs)


def meta(shape):
    return shape.find("./*/p:cNvPr", NS)


def xfrm(shape):
    return shape.find("./*/a:xfrm", NS)


def xy(box, origin="off", size="ext"):
    off, ext = box.find(f"a:{origin}", NS), box.find(f"a:{size}", NS)
    return tuple(int(n) / 9525 for n in (off.attrib["x"], off.attrib["y"], ext.attrib["cx"], ext.attrib["cy"]))


def slides(archive):
    items = archive.infolist()
    if (len(items) > 1500 or len({p.filename for p in items}) != len(items)
            or sum(p.file_size for p in items) > 180 * 1024 * 1024
            or any("vbaproject" in p.filename.lower() for p in items)):
        raise DeckError("请选择常规的原稿 PPTX。")
    document = parse(archive.read(PRESENTATION))
    size = document.find("p:sldSz", NS)
    return original_slides(archive, document), (int(size.attrib["cx"]) / 9525, int(size.attrib["cy"]) / 9525)


def source_page(archive, number):
    order, size = slides(archive)
    if type(number) is not int or not 1 <= number <= len(order):
        raise DeckError(f"原稿共有 {len(order)} 页，请调整来源页。")
    return parse(archive.read(order[number - 1])), size


def diagram_shapes(slide, region):
    left, top, right, bottom = region
    matches = []
    for shape in slide.find(TREE, NS):
        if shape.tag not in SHAPES:
            continue
        transform = xfrm(shape)
        if transform is None:
            continue
        x, y, w, h = xy(transform)
        if x >= left and y >= top and x + w <= right and y + h <= bottom:
            matches.append(shape)
    if not matches:
        raise DeckError("框选范围内没有完整的原生形状。")
    return matches


def diagram_group(picked, tree, region):
    first_id = max(int(c.attrib["id"]) for c in tree.findall(".//p:cNvPr", NS)) + 1
    group = node(tree, "p:grpSp")
    nv = node(group, "p:nvGrpSpPr")
    node(nv, "p:cNvPr", id=str(first_id), name=MARKER)
    node(nv, "p:cNvGrpSpPr")
    node(nv, "p:nvPr")
    position = node(node(group, "p:grpSpPr"), "a:xfrm")
    left, top, right, bottom = region
    width, height = right - left, bottom - top
    scale = min(1180 / width, 385 / height)
    dw, dh = width * scale, height * scale
    node(position, "a:off", x=to_emu((1280 - dw) / 2), y=to_emu(181))
    node(position, "a:ext", cx=to_emu(dw), cy=to_emu(dh))
    node(position, "a:chOff", x=to_emu(left), y=to_emu(top))
    node(position, "a:chExt", cx=to_emu(width), cy=to_emu(height))
    ids = {}
    for original in picked:
        shape = deepcopy(original)
        for element in shape.iter():
            if any(attr.startswith("{" + NS["r"] + "}") for attr in element.attrib):
                raise DeckError("框内含外部对象。请选择只包含形状、文字和连线的示意图。")
            if element.tag == tag("p:cNvPr"):
                if element.attrib["id"] in ids:
                    raise DeckError("来源页存在重复的形状编号，无法保留连线端点。")
                ids[element.attrib["id"]] = str(first_id + len(ids) + 1)
                element.set("id", ids[element.attrib["id"]])
        group.append(shape)
    for kind in ("a:stCxn", "a:endCxn"):
        for endpoint in group.findall(f".//{kind}", NS):
            original = endpoint.attrib["id"]
            if original not in ids:
                raise DeckError("所选连线的端点在框外，请扩大框选范围。")
            endpoint.set("id", ids[original])
    return group


def remove_slide_sources(slide):
    tree = slide.find(TREE, NS)
    removed = False
    for shape in tree.findall("p:sp", NS):
        if meta(shape).get("name") in SOURCE_NAMES:
            tree.remove(shape)
            removed = True
    return removed


def body_shape(tree):
    return next((shape for shape in tree.findall("p:sp", NS) if meta(shape).get("name") == "已确认要点"), None)


def rewrite(archive, changes):
    result = BytesIO()
    with ZipFile(result, "w", ZIP_DEFLATED) as out:
        for part in archive.infolist():
            data = changes[part.filename] if part.filename in changes else archive.read(part)
            out.writestr(part, data)
    return result.getvalue()


def import_diagram(draft, donor, selection):
    from edit_deck import check_draft, shape_text

    source, (width, height) = source_page(donor, selection["sourcePage"])
    region = selection.get("region", [])
    if (not isinstance(region, list) or len(region) != 4
            or any(type(v) not in {int, float} or not math.isfinite(v) for v in region)):
        raise DeckError("请在来源页框选示意图。")
    left, top, right, bottom = region
    if not (0 <= left < right <= width and 0 <= top < bottom <= height):
        raise DeckError("请在来源页内选取有效范围。")
    picked = diagram_shapes(source, region)
    order = check_draft(draft)
    target = selection["targetPage"]
    if type(target) is not int or not 1 <= target <= len(order):
        raise DeckError("目标页码无效。")
    part = order[target - 1]
    slide = parse(draft.read(part))
    tree = slide.find(TREE, NS)
    if any(shape.tag in {tag("p:graphicFrame"), tag("p:pic"), tag("p:grpSp")} for shape in tree):
        raise DeckError("请选择没有主图、图表、表格和其他示意图的目标页。")
    group = diagram_group(picked, tree, region)
    _, top, _, height = xy(xfrm(group))
    body = body_shape(tree)
    if body is not None:
        from deck import estimated_lines

        y = max(529, top + height + 16)
        h = 691 - y
        text = shape_text(body)
        size = next((font for font in (22, 20, 18)
                     if estimated_lines(text, 1164, font) * font * 1.82 <= h), None)
        if size is None:
            raise DeckError("目标页正文与示意图同时放不下，请缩短正文或缩小来源框选范围。")
        geometry = xfrm(body)
        geometry.find("a:off", NS).set("y", to_emu(y))
        geometry.find("a:ext", NS).set("cx", to_emu(1164))
        geometry.find("a:ext", NS).set("cy", to_emu(h))
        for run in body.findall(".//a:rPr", NS) + body.findall(".//a:endParaRPr", NS):
            run.set("sz", str(size * 100))
    remove_slide_sources(slide)
    return rewrite(draft, {part: xml(slide)})


def text_of(paragraph):
    return "".join(run.text or "" for run in paragraph.findall(".//a:t", NS))


def strip_sources(draft):
    from edit_deck import check_draft

    changes = {}
    for part in check_draft(draft):
        slide = parse(draft.read(part))
        if remove_slide_sources(slide):
            body = body_shape(slide.find(TREE, NS))
            if body is not None and xfrm(body) is not None:
                xfrm(body).find("a:ext", NS).set("cx", to_emu(1164))
            changes[part] = xml(slide)
        notes_part = related_part(draft, part, "notesSlide")
        notes = parse(draft.read(notes_part))
        changed = False
        for shape in children(notes, f"{TREE}/p:sp"):
            placeholder = shape.find("p:nvSpPr/p:nvPr/p:ph", NS)
            if placeholder is None or placeholder.get("type") != "body":
                continue
            text_body = shape.find("p:txBody", NS)
            deleting = False
            for para in children(text_body, "a:p"):
                first = para.find("a:r/a:rPr", NS)
                if first is not None and first.get("b") == "1":
                    deleting = text_of(para).strip() == "资料出处"
                if deleting:
                    text_body.remove(para)
                    changed = True
            if not children(text_body, "a:p"):
                node(text_body, "a:p")
        if changed:
            changes[notes_part] = xml(notes)
    return rewrite(draft, changes)


def clr(root, property_name, default):
    if root is None:
        return default
    value = root.find(f"{property_name}/a:srgbClr", NS)
    return value.attrib.get("val", default) if value is not None else default


def preview_shape(shape, scale=1, dx=0, dy=0):
    transform = xfrm(shape)
    if transform is None:
        return []
    x, y, width, height = xy(transform)
    if shape.tag == tag("p:grpSp"):
        gx, gy, gw, gh = xy(transform, "chOff", "chExt")
        if not gw or not gh:
            return []
        own_scale = min(width / gw, height / gh) * scale
        return [model for child in shape if child.tag in SHAPES
                for model in preview_shape(child, own_scale, dx + scale*x - gx*own_scale, dy + scale*y - gy*own_scale)]
    style = shape.find("p:spPr", NS)
    geom = style.find("a:prstGeom", NS)
    text_body = shape.find("p:txBody", NS)
    props = shape.find(".//a:rPr", NS)
    if props is None:
        props = shape.find(".//a:defRPr", NS)
    first = shape.find("p:txBody/a:p/a:pPr", NS)
    line = style.find("a:ln", NS)
    pstyle = text_body.find("a:bodyPr", NS) if text_body is not None else None
    return [{
        "box": [x * scale + dx, y * scale + dy, width * scale, height * scale],
        "geometry": "line" if shape.tag == tag("p:cxnSp") else (geom.get("prst") if geom is not None else "path"),
        "rotate": int(transform.get("rot", "0")) / 60000,
        "flipV": transform.get("flipV") == "1", "flipH": transform.get("flipH") == "1",
        "fill": clr(style, "a:solidFill", None), "stroke": clr(line, "a:solidFill", None),
        "lineWidth": int(line.get("w", "10000")) / 9525 * scale if line is not None else 0,
        "arrow": line is not None and (line.find("a:tailEnd", NS) is not None or line.find("a:headEnd", NS) is not None),
        "text": "\n".join(text_of(p) for p in children(text_body, "a:p")) if text_body is not None else "",
        "size": (int(props.get("sz", "1800")) / 100 if props is not None else 18) * scale,
        "color": clr(props, "a:solidFill", "151515"), "bold": props is not None and props.get("b") == "1",
        "align": first.get("algn", "l") if first is not None else "l",
        "centerY": pstyle is not None and pstyle.get("anchor") == "ctr",
    }]


def inspect_imported_diagrams(slide):
    return [item for group in children(slide, f"{TREE}/p:grpSp") if meta(group).get("name") == MARKER
            for item in preview_shape(group)]


def decode(payload, key):
    raw = base64.b64decode(payload[key], validate=True)
    if len(raw) > MAX_BYTES:
        raise DeckError("请选择不超过 26 MB 的 PPTX。")
    return ZipFile(BytesIO(raw))


def main(payload):
    action = payload["action"]
    if action == "deck/inspect-diagram":
        with decode(payload, "source") as donor:
            slide, size = source_page(donor, payload["sourcePage"])
            return {"size": size, "objects": [item for shape in slide.find(TREE, NS) if shape.tag in SHAPES
                                             for item in preview_shape(shape)]}
    with decode(payload, "draft") as draft:
        if action == "deck/strip-sources":
            content = strip_sources(draft)
        else:
            with decode(payload, "source") as donor:
                content = import_diagram(draft, donor, payload)
    return {"pptx": base64.b64encode(content).decode()}


if __name__ == "__main__":
    try:
        response = main(json.load(sys.stdin))
    except DeckError as error:
        response = {"error": str(error)}
    except (ValueError, BadZipFile, KeyError, TypeError, AttributeError, OSError, ET.XMLSyntaxError):
        response = {"error": "无法处理选中的 PowerPoint 原生示意图。"}
    print(json.dumps(response, ensure_ascii=False))
