#!/usr/bin/env python3
"""Run chapter prompt packs through Gemini Notebook (formerly NotebookLM).

Setup (once):   pip install playwright pyperclip
Run:            python notebook_runner.py
Preview only:   python notebook_runner.py --dry-run
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

HOME = Path.home()
CONFIG = HOME / ".notebook_runner.json"
PROFILE = HOME / ".notebook_runner_chrome"
PORT = 9333

# If Google changes the page, these are the lines to edit.
INPUT_SELECTORS = [
    'textarea[aria-label*="Query box" i]',
    'textarea[placeholder*="Start typing" i]',
    'chat-panel textarea',
    'textarea',
]
COPY_SELECTORS = [
    'button[aria-label*="copy" i]',
    'button[mattooltip*="copy" i]',
    'button[title*="copy" i]',
    'button:has(mat-icon:text-matches("content_copy|copy_all"))',
    'button:has-text("content_copy")',
    'button:has-text("copy_all")',
]
QUIET_SECONDS = 15      # page text must stay unchanged this long
TIMEOUT_SECONDS = 1800   # longest wait for one answer
MAX_CONTINUES = 3
AUTO_CONTINUE = True    # --no-continue turns it off
CONTINUE_PROMPT = "Continue exactly where you stopped, keeping the same format."

PROMPT_RE = re.compile(
    r"^## Prompt (\w+)[^\n]*\n(?:(?!^## Prompt ).)*?^(`{4,})text[ \t]*\n(.*?)^\2[ \t]*$",
    re.M | re.S,
)


def parse_pack(path):
    text = path.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
    return [(m.group(1), m.group(3).strip()) for m in PROMPT_RE.finditer(text)], text


def target_dir(pack, text, root):
    """Folder for the outputs, taken from the path written inside the pack."""
    m = re.search(r"(projects/[\w.-]+/chapters/[\w.-]+/inputs)/research_notes\.md", text)
    if not m:
        return pack.parent / "inputs"
    parts = Path(m.group(1)).parts
    # Works whether the chosen root is above, at, or inside "projects".
    for base in [root, *root.parents]:
        if (base / parts[0] / parts[1]).is_dir():
            return base.joinpath(*parts)
    return root.joinpath(*parts)


def output_name(prompt_id):
    return "draft_script.md" if prompt_id.startswith("S") else "research_notes.md"


def find_packs(root):
    files = [root] if root.is_file() else sorted(root.rglob("*.md"))
    packs = []
    for f in files:
        try:
            prompts, text = parse_pack(f)
        except (UnicodeDecodeError, OSError):
            continue
        if prompts:
            packs.append((f, prompts, text))
    return packs


def load_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def save_json(path, data):
    path.write_text(json.dumps(data, indent=2), encoding="utf-8")


def ask_path(cli_value):
    cfg = load_json(CONFIG)
    value = cli_value
    if not value:
        saved = cfg.get("root", "")
        hint = f" [Enter = {saved}]" if saved else ""
        value = input(f"Path of your project folder (or one prompt file){hint}: ").strip() or saved
    root = Path(value.strip().strip("\"'")).expanduser().resolve()
    if not value or not root.exists():
        sys.exit(f"Path not found: {value!r}")
    cfg["root"] = str(root)
    save_json(CONFIG, cfg)
    return root


def chrome_path():
    candidates = [
        shutil.which("chrome"), shutil.which("google-chrome"),
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ]
    for c in candidates:
        if c and Path(c).is_file():
            return c
    sys.exit("Google Chrome not found. Add its full path in chrome_path().")


def port_open():
    try:
        urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version", timeout=2)
        return True
    except OSError:
        return False


def start_chrome():
    if port_open():
        return
    subprocess.Popen([chrome_path(), f"--remote-debugging-port={PORT}",
                      f"--user-data-dir={PROFILE}", "--no-first-run",
                      "https://notebooklm.google.com/"])
    for _ in range(30):
        if port_open():
            return
        time.sleep(1)
    sys.exit("Chrome did not start. Close the runner's Chrome window and retry.")


def first_visible(page, selectors):
    for s in selectors:
        loc = page.locator(s)
        for i in range(loc.count() - 1, -1, -1):
            if loc.nth(i).is_visible():
                return loc.nth(i)
    return None


def copy_buttons(page):
    """All visible-or-hidden copy buttons, in page order."""
    return page.locator(", ".join(f":is({x})" for x in COPY_SELECTORS))


def dump_buttons(page):
    """Save the page's button labels, to repair the selectors if needed."""
    rows = page.eval_on_selector_all(
        "button",
        "els => els.slice(-40).map(e => [e.getAttribute('aria-label'), e.title,"
        " e.innerText.trim().slice(0, 40), e.className].join(' | '))")
    path = HOME / "notebook_runner_buttons.txt"
    path.write_text("\n".join(rows), encoding="utf-8")
    print(f"\n  Button list saved to {path}")


def clip(action, *args, tries=20):
    """Use the clipboard, retrying while another program has it locked."""
    for attempt in range(tries):
        try:
            return action(*args)
        except Exception as e:  # e.g. Windows "Error calling OpenClipboard"
            if attempt == tries - 1:
                print(f"    clipboard busy, will try again: {e}")
            time.sleep(0.25)
    return None


def is_responding(page):
    """The query box is disabled (placeholder "Responding...") while an answer is generated."""
    box = first_visible(page, INPUT_SELECTORS)
    if box is None:
        return False
    return not box.is_enabled() or "responding" in (box.get_attribute("placeholder") or "").lower()


def wait_until_idle(page):
    start = time.time()
    if is_responding(page):
        print("\n    notebook is still responding, waiting before sending ...", flush=True)
    while is_responding(page):
        if time.time() - start > TIMEOUT_SECONDS:
            raise RuntimeError("Notebook stayed on 'Responding...'. Reload the page and run again.")
        page.wait_for_timeout(1000)


def ask(page, prompt):
    """Send one prompt and return exactly what the copy button puts on the clipboard.

    The script clicks copy itself. If you click it first, that is picked up too.
    """
    import pyperclip
    box = first_visible(page, INPUT_SELECTORS)
    if box is None:
        raise RuntimeError("Chat box not found. Open your notebook's chat panel.")
    wait_until_idle(page)
    before = copy_buttons(page).count()
    box.fill(prompt)
    page.wait_for_timeout(500)
    box.press("Enter")
    sentinel = f"__waiting_{time.time()}__"
    # The marker must be on the clipboard, or an old answer could be saved again.
    for _ in range(10):
        clip(pyperclip.copy, sentinel)
        if clip(pyperclip.paste) == sentinel:
            break
        time.sleep(1)
    else:
        raise RuntimeError("Clipboard stays locked. Close clipboard tools and run again.")
    print("\n    waiting. If the answer is finished and nothing happens, click its COPY button.")
    start = last_change = last_report = last_click = time.time()
    size = -1
    dumped = False
    while time.time() - start < TIMEOUT_SECONDS:
        page.wait_for_timeout(1000)
        if is_responding(page):  # never copy a half-written answer
            clip(pyperclip.copy, sentinel)
            last_change = time.time()
            if time.time() - last_report >= 30:
                last_report = time.time()
                print(f"    ... {int(last_report - start)}s, still responding")
            continue
        got = (clip(pyperclip.paste) or "").replace("\r\n", "\n").strip()
        if got and got != sentinel:
            if got != prompt.strip():
                return got
            clip(pyperclip.copy, sentinel)  # that was the prompt's own copy button
        now = time.time()
        length = len(page.inner_text("body"))
        if abs(length - size) > 5:  # ignore tiny flicker such as counters
            size, last_change = length, now
        buttons = copy_buttons(page)
        count = buttons.count()
        quiet = now - last_change >= QUIET_SECONDS
        if count > before and quiet and now - last_click >= 10:
            last_click = now
            try:
                buttons.last.scroll_into_view_if_needed(timeout=3000)
                buttons.last.click(timeout=3000)
            except Exception:
                try:
                    buttons.last.click(force=True, timeout=3000)
                except Exception as e:
                    print(f"    automatic click failed: {str(e).splitlines()[0]}")
        if not dumped and count <= before and quiet and now - start >= 90:
            dumped = True
            dump_buttons(page)
            print("  No new copy button detected. Click COPY under the answer yourself.")
        if now - last_report >= 30:
            last_report = now
            print(f"    ... {int(now - start)}s, new copy buttons: {max(count - before, 0)}")
    dump_buttons(page)
    raise RuntimeError("No answer copied within the time limit.")


# Three-dot menu (top bar) -> "Delete chat history" -> "Delete".
MENU_SELECTORS = [
    'button:has(mat-icon:text-matches("more_vert"))',
    'button:has-text("more_vert")',
    'button[aria-label*="more" i]',
    'button[aria-label*="option" i]',
    'button[aria-label*="menu" i]',
    'button[aria-label*="setting" i]:has-text("more_vert")',
]
DELETE_RE = re.compile(r"delete chat history", re.I)
DIALOG_TEXT = re.compile(r"delete the full chat history|delete chat history for this", re.I)
CONFIRM_RE = re.compile(r"^\s*delete\s*$", re.I)


def visible_text(page, rx):
    loc = page.get_by_text(rx)
    for j in range(loc.count()):
        if loc.nth(j).is_visible():
            return loc.nth(j)
    return None


def menu_candidates(page):
    """Likely three-dot buttons: by icon, by label, then every top-bar button."""
    seen = []
    for sel in MENU_SELECTORS + ['[aria-haspopup="menu"]', 'header button', 'mat-toolbar button',
                                 'button:has(svg)', 'button']:
        loc = page.locator(sel)
        for i in range(min(loc.count(), 60)):
            seen.append(loc.nth(i))
    return seen


def open_delete_item(page):
    """Try buttons (top of the page first) until one opens a menu with 'Delete chat history'."""
    tried = set()
    for button in menu_candidates(page):
        try:
            if not button.is_visible():
                continue
            box = button.bounding_box()
            if not box or box["y"] > 140:  # the three dots sit in the top bar
                continue
            key = (round(box["x"]), round(box["y"]))
            if key in tried:
                continue
            tried.add(key)
            button.click(timeout=2000)
            page.wait_for_timeout(600)
            item = visible_text(page, DELETE_RE)
            if item:
                return item
            page.keyboard.press("Escape")
            page.wait_for_timeout(200)
        except Exception:
            try:
                page.keyboard.press("Escape")
            except Exception:
                pass
    return None


def clear_chat(page):
    """Delete the chat history. True when the Delete button was confirmed."""
    step = "start"
    try:
        before = copy_buttons(page).count()
        if not before:
            return True
        step = "find the three-dot menu / 'Delete chat history'"
        item = open_delete_item(page)
        if item is None:
            print(f"    clear chat failed at: {step}")
            return False
        step = "click 'Delete chat history'"
        item.click(timeout=5000)
        step = "confirm dialog"
        page.wait_for_timeout(800)
        dialog = page.locator('[role="dialog"], [role="alertdialog"], mat-dialog-container, .cdk-overlay-pane')
        dialog = dialog.filter(has_text=re.compile(r"cannot be undone|delete the full chat", re.I)).last
        btn = dialog.get_by_role("button", name=CONFIRM_RE)
        if not btn.count():
            btn = dialog.locator("button", has_text=CONFIRM_RE)
        btn.last.click(timeout=8000)
        step = "wait for chat to empty"
        for _ in range(20):
            page.wait_for_timeout(500)
            if copy_buttons(page).count() < before:
                return True
        page.wait_for_timeout(2000)
        # Dialog closed means the delete went through, even if other copy buttons remain.
        return dialog.count() == 0 or not dialog.last.is_visible()
    except Exception as e:
        print(f"    clear chat failed at: {step}: {str(e).splitlines()[0]}")
    return False


def finish_chapter(page):
    print("  Chapter complete. Clearing chat ...", end=" ", flush=True)
    if clear_chat(page):
        print("cleared.")
        return
    dump_buttons(page)
    page.keyboard.press("Escape")
    input("  Could not clear it. Delete the chat history yourself, then press Enter: ")


def chapter_number(path):
    m = re.search(r"ch(?:apter)?[ _-]?0*(\d+)", path.name, re.I)
    return int(m.group(1)) if m else None


def incomplete(pid, prompt, answer):
    """Reason the answer looks cut off, or '' if it looks complete. Checks are specific to each prompt."""
    lines = [l for l in answer.rstrip().split("\n") if l.strip()]
    if not lines:
        return "empty"
    last = lines[-1].strip()
    if pid == "0":
        if "READY" not in answer[-200:]:
            return "no READY at the end"
    elif pid == "F":
        if "Other numeric facts" not in answer:
            return "'Other numeric facts' section missing"
    elif pid.startswith("R"):
        for h in re.findall(r"^- (\d+\.\d+) ", prompt.split("Sections:")[-1], re.M):
            if not re.search(rf"^## {re.escape(h)}\b", answer, re.M):
                return f"section {h} missing"
        if not re.search(r"^### 9\.", answer, re.M):
            return "last section has no '### 9.'"
    elif pid.startswith("S"):
        if not re.search(r"^\W*SOURCE\W*:", last, re.I):
            return "does not end with a SOURCE line"
        if not re.search(r"(\]|HYPOTHETICAL\W*)$", last):
            return "SOURCE line is unfinished"
    if last.startswith("|") and not last.endswith("|"):
        return "last table row is unfinished"
    if re.search(r"[A-Za-z,(]$", last) and not last.startswith(("#", "|")) and pid not in ("0",):
        if pid != "F" or last.startswith(("|",)):
            return "ends in the middle of a sentence"
    return ""


def looks_cut_off(answer):
    fences = re.findall(r"^[ \t]*```", answer, re.M)
    return len(fences) % 2 == 1


def run_pack(page, pack, prompts, text, root, redo, confirm=True, clear=True):
    out = target_dir(pack, text, root)
    out.mkdir(parents=True, exist_ok=True)
    state_file = out / ".runner_state.json"
    state = {} if redo else load_json(state_file)
    done = state.get("done", [])
    todo = [(i, p) for i, p in prompts if i not in done]
    if not todo:
        print(f"Skipping {pack.name}: already complete.")
        return False
    print(f"\n=== {pack.name} -> {out}")
    if confirm:
        print("In Chrome: open the notebook with ONLY the book selected, and start a NEW chat")
        print("(clear chat history). If resuming this chapter, keep the existing chat.")
        if input("Press Enter when ready, or type s to skip: ").strip().lower() == "s":
            return False
    if not done:  # fresh chapter: keep a backup of anything already there
        stamp = time.strftime("%Y%m%d-%H%M%S")
        for name in ("research_notes.md", "draft_script.md"):
            f = out / name
            if f.exists() and f.stat().st_size:
                f.rename(f.with_name(f"{f.name}.{stamp}.bak"))
    pages = [p for p in page.context.pages if "google.com" in p.url]
    if pages:
        page = pages[-1]
    page.bring_to_front()
    for pid, prompt in todo:
        print(f"  Prompt {pid} ...", end=" ", flush=True)
        parts = [ask(page, prompt)]
        for _ in range(MAX_CONTINUES if AUTO_CONTINUE else 0):
            why = incomplete(pid, prompt, "\n".join(parts))
            if not why:
                break
            print(f"cut off ({why}), continuing ...", end=" ", flush=True)
            nxt = ask(page, CONTINUE_PROMPT)
            if nxt in parts:
                break
            parts.append(nxt)
        answer = "\n".join(parts)
        with open(out / output_name(pid), "a", encoding="utf-8", newline="\n") as f:
            f.write(answer + "\n\n")
        done.append(pid)
        save_json(state_file, {"done": done})
        why = incomplete(pid, prompt, answer)
        warn = f"  <-- CHECK, may be incomplete: {why}" if why else ""
        print(f"saved ({len(answer)} chars){warn}")
    if clear:
        finish_chapter(page)
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path", nargs="?", help="project folder or one prompt file")
    ap.add_argument("--dry-run", action="store_true", help="list prompts and targets only")
    ap.add_argument("--redo", action="store_true", help="start chapters again (old files are backed up)")
    ap.add_argument("--start", type=int, default=4, help="first chapter to run (default 4)")
    ap.add_argument("--keep-chat", action="store_true", help="do not delete chat history after each chapter")
    ap.add_argument("--no-continue", action="store_true", help="do not send the Continue prompt for cut-off answers")
    args = ap.parse_args()
    global AUTO_CONTINUE
    AUTO_CONTINUE = not args.no_continue
    root = ask_path(args.path)
    packs = find_packs(root)
    if root.is_dir():
        packs = sorted((p for p in packs if (chapter_number(p[0]) or -1) >= args.start),
                       key=lambda p: (chapter_number(p[0]), p[0].name))
    if not packs:
        sys.exit(f"No prompt files for chapter {args.start} or later found there.")
    base = root.parent if root.is_file() else root
    for pack, prompts, text in packs:
        print(f"{pack.name}: {', '.join(i for i, _ in prompts)}")
        print(f"   saves to {target_dir(pack, text, base)}")
    if args.dry_run:
        return
    from playwright.sync_api import sync_playwright
    start_chrome()
    input("\nSign in to Google in the Chrome window (first time only), then press Enter: ")
    with sync_playwright() as pw:
        browser = pw.chromium.connect_over_cdp(f"http://127.0.0.1:{PORT}")
        ctx = browser.contexts[0]
        page = ctx.pages[-1] if ctx.pages else ctx.new_page()
        try:
            confirm = True  # ask before the first chapter only
            for pack, prompts, text in packs:
                if run_pack(page, pack, prompts, text, base, args.redo, confirm, not args.keep_chat):
                    confirm = False
        except KeyboardInterrupt:
            print("\nStopped. Run again to resume.")
        except Exception as e:
            sys.exit(f"\nStopped: {e}\nFinished prompts are saved. Run again to resume.")
    print("\nDone.")


if __name__ == "__main__":
    main()