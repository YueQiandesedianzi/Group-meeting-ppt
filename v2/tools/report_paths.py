"""Serialize report file references without local machine paths."""

from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[2]


def report_path(path):
    path = Path(path).resolve()
    if path.is_relative_to(REPO_ROOT):
        return path.relative_to(REPO_ROOT).as_posix()
    return path.name
