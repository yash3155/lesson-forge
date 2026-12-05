"""Generate copy-paste NotebookLM / RAG prompt packs, one per chapter, from a chapter map.

Usage:  python tools/gen_research_prompts.py projects/hull-9e/chapter_map.md hull-9e "Hull, Options, Futures, and Other Derivatives, 9th edition"
Output: prompts/research/<book-id>/chNN-<slug>.md  and  prompts/research/<book-id>/README.md
Stdlib only. Re-running overwrites the generated files (never edit them by hand; edit this script).
"""
from __future__ import annotations

import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

SECTIONS_PER_PROMPT = 2
# Prompts contain ```latex fences, so the copy-paste blocks use a longer fence.
OPEN = "````text\n"
CLOSE = "````\n"

CHAPTER_RE = re.compile(r"^#### Chapter (\d+)\.\s+(.+?)\s*$")
SCOPE_RE = re.compile(r"^\*\*Scope:\*\*\s*(.+)$")
STARTS_RE = re.compile(r"^\*\*Starts:\*\*\s*PDF p\.\s*(\d+)")
SECTION_RE = re.compile(r"^- (\d+\.\d+)\s+(.+?)\s+—\s+PDF p\.\s*(\d+)\s*$")
APPENDIX_RE = re.compile(r"^- (Appendix[^—]*?)\s+—\s+PDF p\.\s*(\d+)\s*$")


@dataclass
class Chapter:
    number: int
    title: str
    scope: str = ""
    start_pdf: int | None = None
    sections: list[tuple[str, str, int]] = field(default_factory=list)  # (number, title, pdf page)
    appendices: list[tuple[str, int]] = field(default_factory=list)

    @property
    def folder(self) -> str:
        return f"ch{self.number:02d}"

    @property
    def slug(self) -> str:
        s = self.title.lower().replace("’", "").replace("'", "")
        s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
        if len(s) > 50:
            s = s[:50].rsplit("-", 1)[0]
        return f"{self.folder}-{s}"


def parse(map_path: Path) -> list[Chapter]:
    chapters: list[Chapter] = []
    current: Chapter | None = None
    for raw in map_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if m := CHAPTER_RE.match(line):
            current = Chapter(int(m.group(1)), m.group(2))
            chapters.append(current)
        elif line.startswith("## "):
            current = None
        elif current is None:
            continue
        elif m := SCOPE_RE.match(line):
            current.scope = m.group(1)
        elif m := STARTS_RE.match(line):
            current.start_pdf = int(m.group(1))
        elif m := SECTION_RE.match(line):
            current.sections.append((m.group(1), m.group(2), int(m.group(3))))
        elif m := APPENDIX_RE.match(line):
            current.appendices.append((m.group(1).strip(), int(m.group(2))))
    return chapters


RULES = """You are helping me build a source-grounded video lesson. Follow these rules in every answer of this conversation:

1. Use ONLY the selected source ({book}). If something is not in the source, write `NOT IN SOURCE` instead of guessing. If you add outside context, put it under a heading `External context (not from the book)` with a citation.
2. Cite every claim, number, formula, table and worked example with the section number and the **printed book page** (not the PDF page), for example `[Hull §4.2, p. 81]`.
3. Copy every number in a worked example, table or formula **exactly as printed**, including rounding. Never recompute and replace a printed number. If you notice a printed number that looks inconsistent, keep it and add `CHECK:` with your concern.
4. Write every formula in LaTeX inside a fenced code block marked `latex` (so backslashes survive copy-paste), followed by a line `Where:` that defines every symbol with its meaning and unit.
5. Label any example that you invent (not from the book) as `HYPOTHETICAL`.
6. Write for a motivated beginner: concrete situation first, intuition before jargon, and define each term, acronym, symbol and convention when it first matters.
7. Use Markdown headings exactly as requested so my tools can parse the answer. Do not add a preamble or closing remarks.
8. Write in English. (My system produces the Hindi version later from the approved English, keeping English finance terms.)"""

RESEARCH_FORMAT = """For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)"""

SCRIPT_FORMAT = """Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it."""


def batches(items: list, size: int) -> list[list]:
    return [items[i:i + size] for i in range(0, len(items), size)]


def section_lines(batch: list[tuple[str, str, int]]) -> str:
    return "\n".join(f"- {n} {t} (starts at PDF page {p})" for n, t, p in batch)


def render_chapter(ch: Chapter, book_id: str, book_title: str, prev_ch: Chapter | None, next_ch: Chapter | None) -> str:
    rules = RULES.format(book=book_title)
    inputs_dir = f"projects/{book_id}/chapters/{ch.folder}/inputs"
    research_batches = batches(ch.sections, SECTIONS_PER_PROMPT)
    appendix_items = [(f"{ch.number}.A{i + 1}", name, page) for i, (name, page) in enumerate(ch.appendices)]
    if appendix_items:
        research_batches.append(appendix_items)
    script_batches = batches(ch.sections, SECTIONS_PER_PROMPT)

    out: list[str] = []
    out.append(f"# {book_title} — Chapter {ch.number}: {ch.title}\n")
    out.append(f"**Scope:** {ch.scope}  \n**Starts:** PDF p. {ch.start_pdf}  \n"
               f"**Sections:** {', '.join(n for n, _, _ in ch.sections)}"
               + (f"  \n**Appendices:** {', '.join(a for a, _ in ch.appendices)}" if ch.appendices else "") + "\n")
    out.append("## How to use this pack\n")
    out.append(
        "1. Open NotebookLM (or your RAG tool) with **only this book** selected as the source. Start a **new chat** for this chapter.\n"
        "2. Paste **Prompt 0** once. Save its `## Chapter overview` answer as the first part of "
        f"`{inputs_dir}/research_notes.md`.\n"
        f"3. Paste the research prompts **R1…R{len(research_batches)}** one at a time. Append each answer, in order, to `{inputs_dir}/research_notes.md`.\n"
        f"4. Paste **Prompt F** (fact register). Append the answer to the same `research_notes.md`.\n"
        f"5. Paste the script prompts **S1…S{len(script_batches) + 1}** one at a time. Append each answer, in order, to `{inputs_dir}/draft_script.md`.\n"
        "6. If an answer is cut off, paste: `Continue exactly where you stopped, keeping the same format.`\n"
        "7. Tip: copy answers with NotebookLM's **copy** button (keeps Markdown and the ```latex blocks).\n"
        f"8. Then run `video check {book_id} {ch.folder}` (after the authoring step) — it verifies every number against the fact register.\n")

    out.append("---\n\n## Prompt 0 — Rules and chapter context\n")
    prev_txt = f"Chapter {prev_ch.number} ({prev_ch.title})" if prev_ch else "none (this is the first chapter)"
    next_txt = f"Chapter {next_ch.number} ({next_ch.title})" if next_ch else "none (this is the last chapter)"
    out.append(OPEN + rules + "\n\n"
               f"We are working on Chapter {ch.number}: {ch.title}.\n"
               f"Chapter scope: {ch.scope}\n"
               f"Previous chapter: {prev_txt}. Next chapter: {next_txt}.\n"
               f"Sections:\n{section_lines(ch.sections)}\n\n"
               "First, reply with:\n"
               "## Chapter overview\n"
               "- The learner's big question this chapter answers (1–2 sentences).\n"
               "- Prerequisites from earlier chapters (bullets, with chapter numbers).\n"
               "- The 5–8 key ideas in teaching order (bullets).\n"
               "- What later chapters build on this chapter (bullets, with chapter numbers).\n"
               "Then write READY.\n" + CLOSE)

    for i, batch in enumerate(research_batches, 1):
        out.append(f"## Prompt R{i} — Research notes: {', '.join(n for n, _, _ in batch)}\n")
        out.append(OPEN + RESEARCH_FORMAT + "\n\nSections:\n" + section_lines(batch) + "\n" + CLOSE)

    out.append("## Prompt F — Fact and number register (used to verify every calculation)\n")
    out.append(OPEN
               + f"List EVERY numbered equation, worked example, table and numeric fact in Chapter {ch.number} "
               "(including appendices), in book order, using exactly this structure:\n\n"
               "## Fact register\n"
               "### Equations\n"
               "| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |\n"
               "### Worked examples\n"
               "For each example: `#### Example <no.> (p. NN)`, then a table | Input | Symbol | Value as printed | Unit |, "
               "then a table | Output | Symbol | Value as printed | Unit | Rounding as printed |.\n"
               "### Tables\n"
               "For each table: `#### Table <no.> (p. NN)` and the table reproduced with values exactly as printed.\n"
               "### Other numeric facts\n"
               "| Fact | Value as printed | Book page |\n\n"
               "Do not compute anything new. Copy values exactly as printed. Mark anything unclear with CHECK:.\n" + CLOSE)

    for i, batch in enumerate(script_batches, 1):
        first = i == 1
        out.append(f"## Prompt S{i} — Draft script: {', '.join(n for n, _, _ in batch)}\n")
        extra = ("\nBegin with one opening scene (TEMPLATE: concept_card) that poses the chapter's big question "
                 "with a concrete situation, before the first section.\n") if first else ""
        out.append(OPEN + SCRIPT_FORMAT + extra + "\n\nSections:\n" + section_lines(batch) + "\n" + CLOSE)

    out.append(f"## Prompt S{len(script_batches) + 1} — Draft script: chapter recap and bridge\n")
    out.append(OPEN
               + "Using the same script format, write the final part of the lesson:\n"
               "1. A recap scene (TEMPLATE: recap) with the 5–8 most important takeaways of the chapter, in teaching order, "
               "each with its key formula if any.\n"
               "2. Two retrieval-question scenes (TEMPLATE: concept_card): ask the question, then SAY a pause cue [PAUSE 3s], "
               "then reveal and explain the answer.\n"
               f"3. A closing bridge scene (TEMPLATE: roadmap) explaining how this chapter prepares for {next_txt}.\n"
               + ("4. If the appendices matter for the main lesson, add one short scene per appendix that states the result "
                  "and why it matters (no full proofs).\n" if ch.appendices else "")
               + CLOSE)
    return "\n".join(out)


def main() -> int:
    if len(sys.argv) != 4:
        print(__doc__)
        return 2
    map_path, book_id, book_title = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
    root = Path(__file__).resolve().parent.parent
    out_dir = root / "prompts" / "research" / book_id
    out_dir.mkdir(parents=True, exist_ok=True)
    chapters = parse(map_path)
    if not chapters:
        print("No chapters found — check the map format.")
        return 1
    index = [f"# Research prompt packs — {book_title}\n",
             "Generated by `tools/gen_research_prompts.py` from the chapter map. One file per chapter; "
             "see **How to use this pack** inside each file.\n",
             "| Chapter | Sections | Prompt pack | Save answers to |", "| --- | --- | --- | --- |"]
    for i, ch in enumerate(chapters):
        prev_ch = chapters[i - 1] if i > 0 else None
        next_ch = chapters[i + 1] if i + 1 < len(chapters) else None
        (out_dir / f"{ch.slug}.md").write_text(render_chapter(ch, book_id, book_title, prev_ch, next_ch), encoding="utf-8", newline="\n")
        index.append(f"| {ch.number}. {ch.title} | {len(ch.sections)} | [{ch.slug}.md]({ch.slug}.md) | "
                     f"`projects/{book_id}/chapters/{ch.folder}/inputs/` |")
    (out_dir / "README.md").write_text("\n".join(index) + "\n", encoding="utf-8", newline="\n")
    print(f"Wrote {len(chapters)} prompt packs to {out_dir}")
    for ch in chapters:
        print(f"  {ch.slug}: {len(ch.sections)} sections, {len(ch.appendices)} appendices")
    return 0


if __name__ == "__main__":
    sys.exit(main())
