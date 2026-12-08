"""Build native group slides while keeping the reference master and chapter title."""
import base64
from copy import deepcopy
from io import BytesIO
import json
import posixpath
import sys
from unicodedata import east_asian_width
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile

from PIL import Image, UnidentifiedImageError

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}
for prefix, uri in NS.items():
    ET.register_namespace(prefix, uri)

REL = "http://schemas.openxmlformats.org/package/2006/relationships"
TYPES = "http://schemas.openxmlformats.org/package/2006/content-types"
PRESENTATION = "ppt/presentation.xml"
EMU_PER_PIXEL = 9525


class DeckError(Exception):
    pass


def tag(name):
    prefix, local_name = name.split(":")
    return f"{{{NS[prefix]}}}{local_name}"


def add(parent, element, attrs=None, **attributes):
    return ET.SubElement(parent, tag(element), attrs or {}, **attributes)


def xml(node):
    return ET.tostring(node, encoding="utf-8", xml_declaration=True)


def rels_name(part):
    directory, leaf = posixpath.split(part)
    return posixpath.join(directory, "_rels", leaf + ".rels")


def resolve_part(part, target):
    return target.lstrip("/") if target.startswith("/") else posixpath.normpath(
        posixpath.join(posixpath.dirname(part), target))


def relations(*rows):
    root = ET.Element("Relationships", xmlns=REL)
    for rel_id, role, target in rows:
        ET.SubElement(root, "Relationship", Id=rel_id, Type=f"{NS['r']}/{role}", Target=target)
    return root


def related_part(source, part, role):
    relationships = ET.fromstring(source.read(rels_name(part)))
    relation = next((row for row in relationships if row.attrib["Type"] == f"{NS['r']}/{role}"), None)
    if relation is None:
        raise DeckError(f"组模板缺少 {role} 关系。")
    return resolve_part(part, relation.attrib["Target"])


def original_slides(source, presentation):
    relationships = ET.fromstring(source.read(rels_name(PRESENTATION)))
    targets = {row.attrib["Id"]: row.attrib["Target"] for row in relationships}
    return [resolve_part(PRESENTATION, targets[entry.attrib[tag("r:id")]])
            for entry in presentation.find("p:sldIdLst", NS)]


def to_emu(value):
    return str(round(value * EMU_PER_PIXEL))


def transform(parent, box):
    x, y, width, height = box
    element = add(parent, "a:xfrm")
    add(element, "a:off", x=to_emu(x), y=to_emu(y))
    add(element, "a:ext", cx=to_emu(width), cy=to_emu(height))


def paragraph(body, text, size, color="151515", bold=False, bullet=False):
    element = add(body, "a:p")
    props = add(element, "a:pPr")
    spacing = add(props, "a:lnSpc")
    add(spacing, "a:spcPct", val="130000")
    if bullet:
        props.attrib.update(marL="190500", indent="-190500")
        add(props, "a:buChar", char="•")
    else:
        add(props, "a:buNone")
    run = add(element, "a:r")
    style = add(run, "a:rPr", lang="zh-CN", altLang="en-US", sz=str(size * 100), b=str(int(bold)))
    add(add(style, "a:solidFill"), "a:srgbClr", val=color)
    add(style, "a:latin", typeface="Times New Roman")
    add(style, "a:ea", typeface="Microsoft YaHei")
    add(run, "a:t").text = text


def text_box(tree, shape_id, name, box, lines, size=24, color="151515", bold=False, bullet=False):
    shape = add(tree, "p:sp")
    meta = add(shape, "p:nvSpPr")
    add(meta, "p:cNvPr", id=str(shape_id), name=name)
    add(meta, "p:cNvSpPr", txBox="1")
    add(meta, "p:nvPr")
    properties = add(shape, "p:spPr")
    transform(properties, box)
    add(add(properties, "a:prstGeom", prst="rect"), "a:avLst")
    add(properties, "a:noFill")
    body = add(shape, "p:txBody")
    add(body, "a:bodyPr", wrap="square", lIns="0", rIns="0", tIns="0", bIns="0")
    add(body, "a:lstStyle")
    for line in lines:
        paragraph(body, line, size, color, bold, bullet)


def estimated_lines(text, width, size):
    count = 0
    for line in text.split("\n"):
        count += 1
        line_width = 0
        for char in line:
            factor = 1 if east_asian_width(char) in "FWA" and ord(char) >= 128 else 0.60
            line_width += size * 4 / 3 * factor
            if line_width > width * 0.9:
                count += 1
                line_width = size * 4 / 3 * factor
    return count


def put_text(tree, page, box, number, max_size=26):
    size = next((candidate for candidate in [26, 24, 22, 20, 18]
                 if candidate <= max_size and
                 estimated_lines(page["text"], box[2], candidate) * candidate * 1.88 <= box[3]), None)
    if size is None:
        raise DeckError(f"第 {number} 页要点超出版式容量，请改用通栏或在导图拆分要点后重新确认。")
    text_box(tree, 4, "已确认要点", box, page["text"].split("\n"), size=size)


def read_picture(encoded):
    data = base64.b64decode(encoded, validate=True)
    try:
        with Image.open(BytesIO(data), formats=["PNG", "JPEG", "WEBP"]) as picture:
            width, height = picture.size
            if picture.n_frames != 1:
                raise DeckError("请选择单帧的实验原图。")
            if picture.format == "WEBP":
                converted = BytesIO()
                picture.save(converted, "PNG")
                data, ext = converted.getvalue(), "png"
            else:
                picture.verify()
                ext = {"PNG": "png", "JPEG": "jpeg"}[picture.format]
    except (OSError, UnidentifiedImageError, Image.DecompressionBombError) as error:
        raise DeckError("无法打开所选版式中的实验原图。") from error
    return data, ext, width, height


def put_picture(tree, name, box, dimensions):
    x, y, width, height = box
    image_width, image_height = dimensions
    scale = min(width / image_width, height / image_height)
    image_width, image_height = image_width * scale, image_height * scale
    pic = add(tree, "p:pic")
    meta = add(pic, "p:nvPicPr")
    add(meta, "p:cNvPr", id="6", name=name)
    add(add(meta, "p:cNvPicPr"), "a:picLocks", noChangeAspect="1")
    add(meta, "p:nvPr")
    fill = add(pic, "p:blipFill")
    add(fill, "a:blip", {tag("r:embed"): "rId3"})
    add(add(fill, "a:stretch"), "a:fillRect")
    properties = add(pic, "p:spPr")
    transform(properties, (x + (width - image_width) / 2, y + (height - image_height) / 2, image_width, image_height))
    add(add(properties, "a:prstGeom", prst="rect"), "a:avLst")


def blank_slide(sample, chapter):
    slide = ET.Element(tag("p:sld"))
    name = add(slide, "p:cSld")
    tree = add(name, "p:spTree")
    original = sample.find("p:cSld/p:spTree", NS)
    for node in original[:2]:
        tree.append(deepcopy(node))
    title = next(
        deepcopy(shape) for shape in original.findall("p:sp", NS)
        if shape.find("p:nvSpPr/p:nvPr/p:ph", NS) is not None
        and shape.find("p:nvSpPr/p:nvPr/p:ph", NS).get("type") == "title"
    )
    title.find("p:nvSpPr/p:cNvPr", NS).set("name", "章节标题")
    title.find(".//a:t", NS).text = chapter
    tree.append(title)
    slide.append(deepcopy(sample.find("p:clrMapOvr", NS)))
    return slide, tree


def speaker_notes(sample, sources):
    notes = deepcopy(sample)
    for shape in notes.findall("p:cSld/p:spTree/p:sp", NS):
        placeholder = shape.find("p:nvSpPr/p:nvPr/p:ph", NS)
        if placeholder is None or placeholder.get("type") != "body":
            continue
        body = shape.find("p:txBody", NS)
        for line in body.findall("a:p", NS):
            body.remove(line)
        paragraph(body, "资料出处", 12, bold=True)
        for ref in sources:
            paragraph(body, ref, 12, bullet=True)
    return notes


def render_slide(sample, page, picture, number):
    slide, tree = blank_slide(sample, page["chapter"])
    layout = page["layout"]
    text_box(tree, 3, "主题", (58, 129, 1164, 48), [page["topic"]], color="0000CC", bold=True)
    if layout == "figure-side":
        put_picture(tree, "实验原图", (58, 194, 664, 442), picture[2:])
        put_text(tree, page, (765, 216, 456, 408), number)
    elif layout == "figure-wide":
        put_picture(tree, "实验原图", (58, 181, 1164, 406), picture[2:])
        put_text(tree, page, (58, 600, 1164, 83), number)
    elif layout == "evidence":
        put_text(tree, page, (58, 199, 680, 424), number, max_size=24)
        text_box(tree, 5, "出处标题", (768, 129, 453, 48), ["资料出处"], color="0000CC", bold=True)
        refs = page["visibleSources"]
        lines = refs if len(refs) <= 4 else refs[:4] + ["其余出处见演讲者备注"]
        text_box(tree, 7, "出处", (768, 199, 453, 424), lines, size=18, bullet=True)
    else:
        put_text(tree, page, (58, 199, 1164, 453), number)
    return slide


def reference_parts(source, roots):
    """Copy template relationships transitively for the selected masters only."""
    parts = {}
    pending = list(roots)
    while pending:
        part = pending.pop()
        if part in parts:
            continue
        parts[part] = source.read(part)
        rel_path = rels_name(part)
        if rel_path not in source.namelist():
            continue
        parts[rel_path] = data = source.read(rel_path)
        for row in ET.fromstring(data):
            if row.get("TargetMode") == "External":
                raise DeckError("组模板母版含外部链接，请使用本地资源版模板。")
            target = row.attrib["Target"]
            dependency = posixpath.normpath(posixpath.join(posixpath.dirname(part), target))
            if dependency.startswith(("ppt/slides/", "ppt/notesSlides/")):
                raise DeckError("组模板的母版不能依赖原演示页。")
            pending.append(dependency)
    return parts


def content_types(source, parts, count):
    original = ET.fromstring(source.read("[Content_Types].xml"))
    types = ET.Element("Types", xmlns=TYPES)
    extensions = {part.rsplit(".", 1)[-1] for part in parts}
    for entry in original:
        if entry.get("Extension") in extensions or entry.get("PartName", "")[1:] in parts:
            types.append(ET.Element(entry.tag.split("}")[-1], entry.attrib))
    for extension, media_type in (("png", "image/png"), ("jpeg", "image/jpeg")):
        if extension in extensions and all(node.get("Extension") != extension for node in types):
            ET.SubElement(types, "Default", Extension=extension, ContentType=media_type)
    for index in range(1, count + 1):
        for folder, part in (("slides", "slide"), ("notesSlides", "notesSlide")):
            name = f"/ppt/{folder}/{part}{index}.xml"
            if all(node.get("PartName") != name for node in types):
                ET.SubElement(types, "Override", PartName=name,
                              ContentType=f"application/vnd.openxmlformats-officedocument.presentationml.{part}+xml")
    return xml(types)


def render(payload):
    with ZipFile(payload["template"]) as source:
        sample_presentation = ET.fromstring(source.read(PRESENTATION))
        size = sample_presentation.find("p:sldSz", NS)
        if (size.get("cx"), size.get("cy")) != ("12192000", "6858000"):
            raise DeckError("组会模板尺寸应为 13⅓ × 7½ 英寸（16:9）。")
        reference = original_slides(source, sample_presentation)[3]
        sample = ET.fromstring(source.read(reference))
        layout_part = related_part(source, reference, "slideLayout")
        master = related_part(source, layout_part, "slideMaster")
        note_part = related_part(source, reference, "notesSlide")
        notes_master = related_part(source, note_part, "notesMaster")
        notes_sample = ET.fromstring(source.read(note_part))
        parts = reference_parts(source, [master, notes_master])
        parts["_rels/.rels"] = xml(relations(("rId1", "officeDocument", PRESENTATION)))
        presentation = ET.Element(tag("p:presentation"))
        add(add(presentation, "p:sldMasterIdLst"), "p:sldMasterId", {tag("r:id"): "rId1", "id": "2147483648"})
        add(add(presentation, "p:notesMasterIdLst"), "p:notesMasterId", {tag("r:id"): "rId2"})
        ids = add(presentation, "p:sldIdLst")
        for name in ("sldSz", "notesSz", "defaultTextStyle"):
            presentation.append(deepcopy(sample_presentation.find(f"p:{name}", NS)))
        presentation_rels = [
            ("rId1", "slideMaster", posixpath.relpath(master, "ppt")),
            ("rId2", "notesMaster", posixpath.relpath(notes_master, "ppt")),
        ]
        pictures = {}
        for n, page in enumerate(payload["pages"], 1):
            rel_id = f"rId{n+2}"
            add(ids, "p:sldId", {tag("r:id"): rel_id, "id": str(255+n)})
            slide, notes = f"slides/slide{n}.xml", f"notesSlides/notesSlide{n}.xml"
            presentation_rels.append((rel_id, "slide", slide))
            slide_rels = [
                ("rId1", "slideLayout", posixpath.relpath(layout_part, "ppt/slides")),
                ("rId2", "notesSlide", "../" + notes),
            ]
            picture = None
            if page["layout"].startswith("figure-"):
                key = page["image"]
                if key not in pictures:
                    picture = read_picture(payload["images"][key])
                    media = f"media/review-image-{n}.{picture[1]}"
                    parts["ppt/" + media] = picture[0]
                    pictures[key] = (picture, media)
                picture, media = pictures[key]
                slide_rels.append(("rId3", "image", "../" + media))
            parts["ppt/" + slide] = xml(render_slide(sample, page, picture, n))
            parts[rels_name("ppt/" + slide)] = xml(relations(*slide_rels))
            parts["ppt/" + notes] = xml(speaker_notes(notes_sample, page["sources"]))
            parts[rels_name("ppt/" + notes)] = xml(relations(
                ("rId1", "slide", "../" + slide),
                ("rId2", "notesMaster", posixpath.relpath(notes_master, "ppt/notesSlides")),
            ))
        parts[PRESENTATION] = xml(presentation)
        parts[rels_name(PRESENTATION)] = xml(relations(*presentation_rels))
        parts["[Content_Types].xml"] = content_types(source, parts, len(payload["pages"]))
    output = BytesIO()
    with ZipFile(output, "w", ZIP_DEFLATED) as deck:
        for name, data in parts.items():
            deck.writestr(name, data)
    return output.getvalue()


if __name__ == "__main__":
    try:
        pptx = render(json.load(sys.stdin))
        print(json.dumps({"pptx": base64.b64encode(pptx).decode("ascii")}))
    except DeckError as error:
        print(json.dumps({"error": str(error)}, ensure_ascii=False))
    except (OSError, BadZipFile, KeyError, TypeError, IndexError, StopIteration, ET.ParseError):
        print(json.dumps({"error": "无法读取组会模板，请确认文件格式为 PPTX，并检查第 4 页的标题占位符和演讲者备注。"}, ensure_ascii=False))
