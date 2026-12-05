import { describe, expect, it } from "vitest";
import { audioPostArgs } from "../../src/media/audio-post.js";
import { checkAsrMatch } from "../../src/qa/asr.js";
import { resolveInlineCues, stripInlineCues } from "../../src/timeline/inline-cues.js";

describe("WP-14 Word alignment, ASR number check, audio polish", () => {
  it("catches wrong spoken numbers in en and hi via ASR-MATCH", () => {
    const enBad = checkAsrMatch(
      "seg1",
      "The rate is nine point seven five eight percent.",
      "The rate is eight point seven five eight percent.",
      "en",
    );
    expect(enBad[0]?.code).toBe("ASR-MATCH");

    const hiBad = checkAsrMatch(
      "seg2",
      "ब्याज दर नौ दशमलव सात पाँच आठ प्रतिशत है।",
      "ब्याज दर आठ दशमलव सात पाँच आठ प्रतिशत है।",
      "hi",
    );
    expect(hiBad[0]?.code).toBe("ASR-MATCH");

    const ok = checkAsrMatch(
      "seg1",
      "The rate is nine point seven five eight percent.",
      "The rate is nine point seven five eight percent.",
      "en",
    );
    expect(ok).toEqual([]);
  });

  it("fires inline cues within ±2 frames of word onset and falls back to segment start", () => {
    const text = "Put in {^highlight:eq4_3.line2} R m equal to ten percent.";
    expect(stripInlineCues(text)).toBe("Put in R m equal to ten percent.");

    const fallback = resolveInlineCues(text, 100, 30);
    expect(fallback).toEqual([{ kind: "highlight", target: "eq4_3.line2", frame: 100 }]);

    const aligned = resolveInlineCues(text, 100, 30, [
      { word: "Put", startMs: 0, endMs: 200 },
      { word: "in", startMs: 200, endMs: 350 },
      { word: "R", startMs: 400, endMs: 550 },
    ]);
    // 400ms at 30fps = +12 frames -> 112
    expect(aligned[0]?.frame).toBe(112);
  });

  it("builds audio-post ffmpeg chain preserving -16 LUFS / -1 dBTP targets", () => {
    const args = audioPostArgs("in.wav", "out.wav", "music.wav");
    const joined = args.join(" ");
    expect(joined).toContain("highpass=f=80");
    expect(joined).toContain("sidechaincompress");
    expect(joined).toContain("loudnorm=I=-16:TP=-1");
  });
});
