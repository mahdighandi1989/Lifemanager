"""page_map must rebuild the SPA when dist/index.html is present but its bundles are not
(fresh clone: index.html is tracked, frontend/dist/assets is gitignored) — run 2026-12-09."""
import importlib.util
from pathlib import Path

_P = Path(__file__).resolve().parents[1] / "scripts" / "supervisor" / "page_map.py"
_spec = importlib.util.spec_from_file_location("page_map_for_test", _P)
pm = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(pm)


def test_dist_ready_requires_referenced_bundles(tmp_path):
    assert pm._dist_ready(tmp_path) is False  # no index.html
    (tmp_path / "index.html").write_text(
        '<script type="module" src="/assets/index-X.js"></script><link href="/assets/index-X.css">', encoding="utf-8")
    assert pm._dist_ready(tmp_path) is False  # index.html only (fresh clone)
    (tmp_path / "assets").mkdir()
    (tmp_path / "assets" / "index-X.js").write_text("", encoding="utf-8")
    assert pm._dist_ready(tmp_path) is False  # css still missing
    (tmp_path / "assets" / "index-X.css").write_text("", encoding="utf-8")
    assert pm._dist_ready(tmp_path) is True
