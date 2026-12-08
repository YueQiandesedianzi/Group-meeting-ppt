"""Copy a native chart with its workbook, and a native table, between slide packages."""
import base64
from copy import deepcopy
from io import BytesIO
import json
import posixpath
import sys
from xml.etree import ElementTree as StdXml
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile

from lxml import etree as ET

from deck import DeckError, NS, PRESENTATION, REL, TYPES, original_slides, rels_name, resolve_part, tag, text_box, to_emu

CHART = "http://schemas.openxmlformats.org/drawingml/2006/chart"
XML_NS = {**NS, "c": CHART}
GRAPHICS = "p:cSld/p:spTree/p:graphicFrame"
MAX_SIZE = 26 * 1024 * 1024
ALLOWED_PARTS = {"package", "chartStyle", "chartColorStyle", "themeOverride", "image"}


def parse(data):
    return ET.fromstring(data, ET.XMLParser(resolve_entities=False, load_dtd=False, no_network=True))


def xml(root):
    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def relationships(archive, part):
    name = rels_name(part)
    return parse(archive.read(name)) if name in archive.namelist() else ET.Element(f"{{{REL}}}Relationships", nsmap={None: REL})


def target_for(root, part, identifier=None, role=None):
    for entry in root:
        if identifier is not None and entry.get("Id") != identifier:
            continue
        if role is not None and entry.get("Type", "").rsplit("/", 1)[-1] != role:
            continue
        if entry.get("TargetMode") == "External":
            raise DeckError("原生图表依赖外部文件。请先在原稿中嵌入 Excel 数据。")
        return resolve_part(part, entry.attrib["Target"])
    return None


def add_link(root, part, role, target):
    reserved = {node.get("Id") for node in root}
    index = 1
    while f"rId{index}" in reserved:
        index += 1
    identifier = f"rId{index}"
    ET.SubElement(root, f"{{{REL}}}Relationship", Id=identifier, Type=f"{NS['r']}/{role}",
                  Target=posixpath.relpath(target, posixpath.dirname(part)))
    return identifier


def source_frames(slide):
    chart, table = [], []
    for frame in slide.findall(GRAPHICS, NS):
        if frame.find(".//c:chart", XML_NS) is not None:
            chart.append(frame)
        elif frame.find(".//a:tbl", NS) is not None:
            table.append(frame)
    return chart, table


class NativeParts:
    def __init__(self, donor, draft):
        self.donor = donor
        self.existing = set(draft.namelist())
        self.parts = {}
        self.mapping = {}
        self.source_types = parse(donor.read("[Content_Types].xml"))
        self.types = parse(draft.read("[Content_Types].xml"))

    def unused(self, name):
        base, ext = posixpath.splitext(name)
        desired = name
        index = 1
        while desired in self.existing or desired in self.parts:
            desired = f"{base}-dsh{index}{ext}"
            index += 1
        return desired

    def type_for(self, part):
        exact = next((entry.get("ContentType") for entry in self.source_types
                      if entry.get("PartName") == "/" + part), None)
        if exact:
            return exact
        ext = posixpath.splitext(part)[1][1:]
        kind = next((entry.get("ContentType") for entry in self.source_types if entry.get("Extension") == ext), None)
        if not kind:
            raise DeckError("原稿未声明某个图表部件的类型。")
        return kind

    def add(self, source, target, data):
        self.parts[target] = data
        ET.SubElement(self.types, f"{{{TYPES}}}Override", PartName="/" + target, ContentType=self.type_for(source))

    def copy(self, part):
        if part in self.mapping:
            return self.mapping[part]
        final = self.unused(part)
        self.mapping[part] = final
        data = self.donor.read(part)
        self.add(part, final, data)
        old_rels = relationships(self.donor, part)
        if len(old_rels):
            for node in old_rels:
                role = node.attrib["Type"].rsplit("/", 1)[-1]
                if node.get("TargetMode") == "External" or role not in ALLOWED_PARTS:
                    raise DeckError("该图表包含外部依赖或不支持的内嵌部件。")
                child = resolve_part(part, node.attrib["Target"])
                if role == "package" and not child.lower().endswith(".xlsx"):
                    raise DeckError("仅支持以常规 XLSX 嵌入图表数据。")
                node.set("Target", posixpath.relpath(self.copy(child), posixpath.dirname(final)))
            self.parts[rels_name(final)] = xml(old_rels)
        return final


def import_table_style(donor, draft, table, package, updates):
    style_id = table.findtext(".//a:tableStyleId", namespaces=NS)
    if not style_id:
        return
    donor_path = target_for(relationships(donor, PRESENTATION), PRESENTATION, role="tableStyles")
    if not donor_path:
        return
    old = parse(donor.read(donor_path))
    reference = next((entry for entry in old if entry.get("styleId") == style_id), None)
    if reference is None:
        return
    presentation_links = relationships(draft, PRESENTATION)
    current_path = target_for(presentation_links, PRESENTATION, role="tableStyles")
    if current_path:
        styles = parse(draft.read(current_path))
        existing = next((entry for entry in styles if entry.get("styleId") == style_id), None)
        if existing is not None:
            return
        styles.append(deepcopy(reference))
        updates[current_path] = xml(styles)
    else:
        styles = ET.Element(old.tag, {"def": style_id}, nsmap=old.nsmap)
        styles.append(deepcopy(reference))
        current_path = package.unused(donor_path)
        package.add(donor_path, current_path, xml(styles))
        add_link(presentation_links, PRESENTATION, "tableStyles", current_path)
        updates[rels_name(PRESENTATION)] = xml(presentation_links)


def copy_graphic(source, tree, shape_id, box):
    frame = deepcopy(source)
    frame.find("p:nvGraphicFramePr/p:cNvPr", NS).set("id", str(shape_id))
    position = frame.find("p:xfrm", NS)
    for child, keys, values in [("a:off", ("x", "y"), box[:2]), ("a:ext", ("cx", "cy"), box[2:])]:
        for key, value in zip(keys, values):
            position.find(child, NS).set(key, to_emu(value))
    table = frame.find(".//a:tbl", NS)
    if table is not None:
        columns = table.findall("a:tblGrid/a:gridCol", NS)
        rows = table.findall("a:tr", NS)
        for elements, key, limit in [(columns, "w", box[2]), (rows, "h", box[3])]:
            current = sum(int(entry.get(key)) for entry in elements)
            for entry in elements:
                entry.set(key, str(round(int(entry.get(key)) * int(to_emu(limit)) / current)))
    tree.append(frame)
    return frame


def add_label(tree, shape_id, name, box, text, size=18, color="151515", bold=False):
    if not text:
        return
    holder = StdXml.Element("holder")
    text_box(holder, shape_id, name, box, [text], size=size, color=color, bold=bold)
    tree.append(parse(StdXml.tostring(holder[0])))


def build(draft, donor, source_page, target_page, labels):
    from edit_deck import check_draft

    order = check_draft(draft)
    if not isinstance(source_page, int) or not isinstance(target_page, int) or not 1 <= target_page <= len(order):
        raise DeckError("请选择有效的来源页和目标页。")
    source_parts = donor.infolist()
    if (len(source_parts) > 1500 or len({p.filename for p in source_parts}) != len(source_parts)
            or sum(p.file_size for p in source_parts) > 180 * 1024 * 1024
            or any("vbaproject" in p.filename.lower() for p in source_parts)):
        raise DeckError("请选择常规的原稿 PPTX。")
    donor_order = original_slides(donor, parse(donor.read(PRESENTATION)))
    if not 1 <= source_page <= len(donor_order):
        raise DeckError(f"原稿共有 {len(donor_order)} 页，请调整来源页。")
    donor_part, destination = donor_order[source_page - 1], order[target_page - 1]
    donor_slide, slide = parse(donor.read(donor_part)), parse(draft.read(destination))
    charts, tables = source_frames(donor_slide)
    if len(charts) > 1 or len(tables) > 1 or not (charts or tables):
        raise DeckError("请选择只有一张原生图表和／或一张原生表格的来源页。")
    if any(source_frames(slide)) or slide.find("p:cSld/p:spTree/p:pic", NS) is not None:
        raise DeckError("请选择没有图表、表格或主图的目标页。")
    tree = slide.find("p:cSld/p:spTree", NS)
    named = {shape.find("p:nvSpPr/p:cNvPr", NS).get("name"): shape for shape in tree.findall("p:sp", NS)}
    body = named["已确认要点"]
    old_body_plan = body.find("p:spPr/a:xfrm", NS)
    for child, keys, values in [("a:off", ("x", "y"), (58, 551)), ("a:ext", ("cx", "cy"), (1164, 133))]:
        for key, value in zip(keys, values):
            old_body_plan.find(child, NS).set(key, to_emu(value))
    for node in body.findall(".//a:rPr", NS) + body.findall(".//a:endParaRPr", NS):
        node.set("sz", "2200")
    for name in ["出处", "出处标题", "参考文献"]:
        if name in named:
            tree.remove(named[name])
    latest_id = max(int(n.attrib["id"]) for n in tree.findall(".//p:cNvPr", NS))
    package = NativeParts(donor, draft)
    updates = {}
    slide_links = relationships(draft, destination)
    if charts:
        chart = charts[0].find(".//c:chart", XML_NS)
        donor_chart = target_for(relationships(donor, donor_part), donor_part, chart.attrib[tag("r:id")], "chart")
        definition = parse(donor.read(donor_chart))
        data = definition.find("c:externalData", XML_NS)
        workbook = target_for(relationships(donor, donor_chart), donor_chart, data.get(tag("r:id")), "package") if data is not None else None
        if not workbook or not workbook.endswith(".xlsx"):
            raise DeckError("这张图表没有可编辑的嵌入 Excel 数据。")
        with ZipFile(BytesIO(donor.read(workbook))) as embedded:
            if "xl/workbook.xml" not in embedded.namelist():
                raise DeckError("图表的内嵌数据不是可用的 Excel 工作簿。")
        chart_part = package.copy(donor_chart)
        frame = copy_graphic(charts[0], tree, latest_id + 1, (58, 222, 680, 300) if tables else (118, 217, 1044, 312))
        frame.find(".//c:chart", XML_NS).set(tag("r:id"), add_link(slide_links, destination, "chart", chart_part))
        add_label(tree, latest_id + 2, "原图标题", (58, 181, 690, 37), labels.get("chartTitle"),
                  size=20, color="0000CC", bold=True)
        updates[rels_name(destination)] = xml(slide_links)
    if tables:
        left, width = (772, 420) if charts else (220, 840)
        copy_graphic(tables[0], tree, latest_id + 3, (left, 232, width, 212))
        import_table_style(donor, draft, tables[0], package, updates)
        add_label(tree, latest_id + 4, "原表标题", (left, 181, width, 43), labels.get("tableTitle"),
                  size=18, color="0000CC", bold=True)
        add_label(tree, latest_id + 5, "原表说明", (left, 458, width, 74), labels.get("tableNote"), size=15)
    updates[destination] = xml(slide)
    updates["[Content_Types].xml"] = xml(package.types)
    output = BytesIO()
    with ZipFile(output, "w", ZIP_DEFLATED) as result:
        for item in draft.infolist():
            value = updates[item.filename] if item.filename in updates else draft.read(item)
            result.writestr(item, value)
        for name, value in package.parts.items():
            result.writestr(name, value)
    return output.getvalue()


def graph_box(frame):
    pos = frame.find("p:xfrm", NS)
    off, ext = pos.find("a:off", NS), pos.find("a:ext", NS)
    return [int(entry) / 9525 for entry in (off.attrib["x"], off.attrib["y"], ext.attrib["cx"], ext.attrib["cy"])]


def inspect_graphics(deck, part, slide):
    visuals = []
    for frame in slide.findall(GRAPHICS, NS):
        chart = frame.find(".//c:chart", XML_NS)
        table = frame.find(".//a:tbl", NS)
        if table is not None:
            rows = [["".join(n.text or "" for n in cell.findall(".//a:t", NS)) for cell in row.findall("a:tc", NS)]
                    for row in table.findall("a:tr", NS)]
            visuals.append({"kind": "table", "rows": rows, "box": graph_box(frame)})
        elif chart is not None:
            definition = target_for(relationships(deck, part), part, chart.get(tag("r:id")), "chart")
            bar = parse(deck.read(definition)).find(".//c:barChart[c:barDir]", XML_NS)
            series = []
            if bar is not None and bar.find("c:barDir", XML_NS).get("val") == "col":
                for ser in bar.findall("c:ser", XML_NS):
                    title = ser.findtext("c:tx/c:strRef/c:strCache/c:pt/c:v", namespaces=XML_NS)
                    values = [float(n.text) for n in ser.findall("c:val/c:numRef/c:numCache/c:pt/c:v", XML_NS)]
                    labels = [n.text for n in ser.findall("c:cat/c:strRef/c:strCache/c:pt/c:v", XML_NS)]
                    series.append({"title": title, "values": values, "labels": labels})
            visuals.append({"kind": "chart", "series": series, "box": graph_box(frame)})
    return visuals


def main(payload):
    labels = payload.get("labels", {})
    if not isinstance(labels, dict) or any(not isinstance(v, str) or len(v) > 100
                                          for v in labels.values()):
        raise DeckError("图表标题和说明限 100 字。")
    raw, original = [base64.b64decode(payload[key], validate=True) for key in ("draft", "source")]
    if max(len(raw), len(original)) > MAX_SIZE:
        raise DeckError("原稿与目标稿须各小于 26 MB。")
    with ZipFile(BytesIO(raw)) as draft, ZipFile(BytesIO(original)) as donor:
        result = build(draft, donor, payload["sourcePage"], payload["targetPage"], labels)
    return {"pptx": base64.b64encode(result).decode()}


if __name__ == "__main__":
    try:
        response = main(json.load(sys.stdin))
    except DeckError as error:
        response = {"error": str(error)}
    except (ValueError, BadZipFile, KeyError, TypeError, AttributeError, OSError, ET.XMLSyntaxError):
        response = {"error": "无法读取原生图表或表格，请核对来源页及其内嵌数据。"}
    print(json.dumps(response, ensure_ascii=False))
