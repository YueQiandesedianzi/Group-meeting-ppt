"""Read a single document from stdin and preserve its original source positions."""

import io
import json
import sys
from zipfile import ZipFile

from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from pypdf import PdfReader


def read_word(data):
    with ZipFile(io.BytesIO(data)) as archive:
        if sum(member.file_size for member in archive.infolist()) > 96 * 1024 * 1024:
            raise ValueError("Word 文档解压后过大")

    document = Document(io.BytesIO(data))
    paragraph_number = table_number = 0
    heading = ""
    anchors = []
    for block in document.iter_inner_content():
        if isinstance(block, Paragraph):
            paragraph_number += 1
            text = block.text.strip()
            if not text:
                continue
            if block.style and block.style.name.startswith("Heading"):
                heading = text
            anchors.append({
                "id": f"p-{paragraph_number}",
                "kind": "paragraph",
                "label": f"{heading} · 正文第 {paragraph_number} 段" if heading else f"正文第 {paragraph_number} 段",
                "text": text,
            })
        elif isinstance(block, Table):
            table_number += 1
            for row_number, row in enumerate(block.rows, start=1):
                for column_number, cell in enumerate(row.cells, start=1):
                    if not cell.text.strip():
                        continue
                    anchors.append({
                        "id": f"table-{table_number}-{row_number}-{column_number}",
                        "kind": "cell",
                        "label": f"表 {table_number} · 第 {row_number} 行，第 {column_number} 列",
                        "text": cell.text.strip(),
                    })
    return anchors


def read_pdf(data):
    document = PdfReader(io.BytesIO(data))
    if document.is_encrypted:
        raise ValueError("PDF 需要先解锁")
    anchors = []
    for number, page in enumerate(document.pages, start=1):
        text = (page.extract_text() or "").strip()
        anchors.append({
            "id": f"page-{number}",
            "kind": "page",
            "label": f"原 PDF 第 {number} 页",
            "page": number,
            "status": "text" if text else "needs-transcription",
            "text": text,
        })
    return anchors


def read_notes(data):
    return [
        {"id": f"line-{number}", "kind": "line", "label": f"第 {number} 行", "text": line.strip()}
        for number, line in enumerate(data.decode("utf-8-sig").splitlines(), start=1)
        if line.strip()
    ]


if __name__ == "__main__":
    loaders = {"docx": read_word, "pdf": read_pdf, "txt": read_notes, "md": read_notes}
    try:
        content = loaders[sys.argv[1]](sys.stdin.buffer.read())
        json.dump({"anchors": content}, sys.stdout, ensure_ascii=False)
    except ValueError as error:
        json.dump({"error": str(error)}, sys.stdout, ensure_ascii=False)
