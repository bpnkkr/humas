#!/usr/bin/env python3
"""Validasi struktur tim agen Humas Kantah Kubu Raya. Jalankan: python3 tools/validasi.py"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

AGEN = {
    "perencana-konten": [],
    "penulis-video": ["PERLU DICEK"],
    "penulis-grafis": ["PERLU DICEK"],
    "pemeriksa-regulasi": ["PERLU DICEK", "data pribadi", "jangka waktu"],
    "desainer-grafis": [],
    "desainer-motion": [],
    "editor-akhir": ["PERLU DICEK", "data pribadi"],
}
PENGETAHUAN = [
    "profil-kantor.md",
    "identitas-visual.md",
    "layanan-dan-regulasi.md",
    "standar-pelayanan.md",
    "gaya-bahasa.md",
    "spesifikasi-platform.md",
]
CLAUDE_WAJIB = ["PERLU DICEK", "data pribadi", "persetujuan", "konten/", "jangka waktu"]


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    fm = {}
    for line in m.group(1).splitlines():
        if ":" in line and not line.startswith(" "):
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip()
    return fm


def main():
    errors = []
    for nama, wajib in AGEN.items():
        p = ROOT / ".claude" / "agents" / f"{nama}.md"
        if not p.exists():
            errors.append(f"agen hilang: {p.relative_to(ROOT)}")
            continue
        text = p.read_text(encoding="utf-8")
        fm = frontmatter(text)
        if fm is None:
            errors.append(f"{nama}: frontmatter tidak ada")
            continue
        if fm.get("name") != nama:
            errors.append(f"{nama}: name di frontmatter harus '{nama}'")
        for key in ("description", "tools"):
            if not fm.get(key):
                errors.append(f"{nama}: '{key}' kosong")
        for frasa in wajib:
            if frasa.lower() not in text.lower():
                errors.append(f"{nama}: harus memuat aturan '{frasa}'")
    for f in PENGETAHUAN:
        if not (ROOT / "pengetahuan" / f).exists():
            errors.append(f"pengetahuan hilang: pengetahuan/{f}")
    cm = ROOT / "CLAUDE.md"
    if not cm.exists():
        errors.append("CLAUDE.md hilang")
    else:
        t = cm.read_text(encoding="utf-8").lower()
        for frasa in CLAUDE_WAJIB:
            if frasa.lower() not in t:
                errors.append(f"CLAUDE.md: harus memuat '{frasa}'")
        for nama in AGEN:
            if nama not in t:
                errors.append(f"CLAUDE.md: tidak menyebut agen '{nama}'")
    if errors:
        print("GAGAL")
        for e in errors:
            print(" -", e)
        sys.exit(1)
    print("LULUS")


if __name__ == "__main__":
    main()
