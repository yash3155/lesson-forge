import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { compileLessonToIR, loadLessonFile } from "../../src/lesson/index.js";
import { createMathBridge, evaluateCalcs } from "../../src/math/index.js";
import {
  applyLexicon,
  createVerbalizerBridge,
  loadLexicon,
  splitSentences,
  spokenNumber,
  verbalizeText,
} from "../../src/speech/text/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

const EN_CASES: [string, string | undefined, string, string][] = [
  ["0", "int", "USD", "zero"],
  ["1", "int", "USD", "one"],
  ["2", "int", "USD", "two"],
  ["4", "int", "USD", "four"],
  ["9", "int", "USD", "nine"],
  ["10", "int", "USD", "ten"],
  ["11", "int", "USD", "eleven"],
  ["15", "int", "USD", "fifteen"],
  ["19", "int", "USD", "nineteen"],
  ["20", "int", "USD", "twenty"],
  ["21", "int", "USD", "twenty-one"],
  ["35", "int", "USD", "thirty-five"],
  ["42", "int", "USD", "forty-two"],
  ["58", "int", "USD", "fifty-eight"],
  ["64", "int", "USD", "sixty-four"],
  ["79", "int", "USD", "seventy-nine"],
  ["83", "int", "USD", "eighty-three"],
  ["99", "int", "USD", "ninety-nine"],
  ["100", "int", "USD", "one hundred"],
  ["110", "int", "USD", "one hundred ten"],
  ["205", "int", "USD", "two hundred five"],
  ["999", "int", "USD", "nine hundred ninety-nine"],
  ["1000", "int", "USD", "one thousand"],
  ["2008", "int", "USD", "two thousand eight"],
  ["12345", "int", "USD", "twelve thousand three hundred forty-five"],
  ["100000", "int", "USD", "one hundred thousand"],
  ["1000000", "int", "USD", "one million"],
  ["-5", "int", "USD", "minus five"],
  ["0.1", "pct:0", "USD", "ten percent"],
  ["0.08", "pct:0", "USD", "eight percent"],
  ["0.0808", "pct:2", "USD", "eight point zero eight percent"],
  ["0.09758", "pct:3", "USD", "nine point seven five eight percent"],
  ["0.0525", "pct:2", "USD", "five point two five percent"],
  ["0.1234", "pct:1", "USD", "twelve point three percent"],
  ["1.00", "pct:0", "USD", "one hundred percent"],
  ["0.005", "pct:1", "USD", "zero point five percent"],
  ["110.00", "num:2", "USD", "one hundred ten point zero zero"],
  ["110.25", "num:2", "USD", "one hundred ten point two five"],
  ["110.38", "num:2", "USD", "one hundred ten point three eight"],
  ["110.52", "num:2", "USD", "one hundred ten point five two"],
  ["2.71828", "num:5", "USD", "two point seven one eight two eight"],
  ["0.09758", "num:5", "USD", "zero point zero nine seven five eight"],
  ["-3.14", "num:2", "USD", "minus three point one four"],
  ["1", "money:0", "USD", "one dollar"],
  ["100", "money:0", "USD", "one hundred dollars"],
  ["1000", "money:0", "USD", "one thousand dollars"],
  ["20.20", "money:2", "USD", "twenty dollars twenty cents"],
  ["20.01", "money:2", "USD", "twenty dollars one cent"],
  ["1.01", "money:2", "USD", "one dollar one cent"],
  ["110.00", "money:2", "USD", "one hundred ten dollars"],
  ["110.25", "money:2", "USD", "one hundred ten dollars twenty-five cents"],
  ["110.38", "money:2", "USD", "one hundred ten dollars thirty-eight cents"],
  ["110.52", "money:2", "USD", "one hundred ten dollars fifty-two cents"],
  ["500", "money:0", "INR", "five hundred rupees"],
  ["10.50", "money:2", "INR", "ten rupees fifty paise"],
  ["100", "money:0", "EUR", "one hundred euros"],
  ["50", "money:0", "GBP", "fifty pounds"],
  ["0.0001", "bp:0", "USD", "one basis point"],
  ["0.0025", "bp:0", "USD", "twenty-five basis points"],
  ["0.00125", "bp:1", "USD", "twelve point five basis points"],
];

const HI_CASES: [string, string | undefined, string, string][] = [
  ["0", "int", "USD", "शून्य"],
  ["1", "int", "USD", "एक"],
  ["2", "int", "USD", "दो"],
  ["4", "int", "USD", "चार"],
  ["9", "int", "USD", "नौ"],
  ["10", "int", "USD", "दस"],
  ["11", "int", "USD", "ग्यारह"],
  ["15", "int", "USD", "पंद्रह"],
  ["19", "int", "USD", "उन्नीस"],
  ["20", "int", "USD", "बीस"],
  ["21", "int", "USD", "इक्कीस"],
  ["25", "int", "USD", "पच्चीस"],
  ["35", "int", "USD", "पैंतीस"],
  ["42", "int", "USD", "बयालीस"],
  ["50", "int", "USD", "पचास"],
  ["58", "int", "USD", "अट्ठावन"],
  ["64", "int", "USD", "चौंसठ"],
  ["75", "int", "USD", "पचहत्तर"],
  ["89", "int", "USD", "नवासी"],
  ["99", "int", "USD", "निन्यानवे"],
  ["100", "int", "USD", "एक सौ"],
  ["110", "int", "USD", "एक सौ दस"],
  ["205", "int", "USD", "दो सौ पाँच"],
  ["999", "int", "USD", "नौ सौ निन्यानवे"],
  ["1000", "int", "USD", "एक हज़ार"],
  ["2008", "int", "USD", "दो हज़ार आठ"],
  ["12345", "int", "USD", "बारह हज़ार तीन सौ पैंतालीस"],
  ["100000", "int", "USD", "एक लाख"],
  ["1000000", "int", "USD", "दस लाख"],
  ["10000000", "int", "USD", "एक करोड़"],
  ["-5", "int", "USD", "माइनस पाँच"],
  ["0.1", "pct:0", "USD", "दस प्रतिशत"],
  ["0.08", "pct:0", "USD", "आठ प्रतिशत"],
  ["0.0808", "pct:2", "USD", "आठ दशमलव शून्य आठ प्रतिशत"],
  ["0.09758", "pct:3", "USD", "नौ दशमलव सात पाँच आठ प्रतिशत"],
  ["0.0525", "pct:2", "USD", "पाँच दशमलव दो पाँच प्रतिशत"],
  ["0.1234", "pct:1", "USD", "बारह दशमलव तीन प्रतिशत"],
  ["1.00", "pct:0", "USD", "एक सौ प्रतिशत"],
  ["0.005", "pct:1", "USD", "शून्य दशमलव पाँच प्रतिशत"],
  ["110.00", "num:2", "USD", "एक सौ दस दशमलव शून्य शून्य"],
  ["110.25", "num:2", "USD", "एक सौ दस दशमलव दो पाँच"],
  ["110.38", "num:2", "USD", "एक सौ दस दशमलव तीन आठ"],
  ["110.52", "num:2", "USD", "एक सौ दस दशमलव पाँच दो"],
  ["2.71828", "num:5", "USD", "दो दशमलव सात एक आठ दो आठ"],
  ["0.09758", "num:5", "USD", "शून्य दशमलव शून्य नौ सात पाँच आठ"],
  ["-3.14", "num:2", "USD", "माइनस तीन दशमलव एक चार"],
  ["1", "money:0", "USD", "एक डॉलर"],
  ["100", "money:0", "USD", "एक सौ डॉलर"],
  ["1000", "money:0", "USD", "एक हज़ार डॉलर"],
  ["20.20", "money:2", "USD", "बीस डॉलर बीस सेंट"],
  ["20.01", "money:2", "USD", "बीस डॉलर एक सेंट"],
  ["110.00", "money:2", "USD", "एक सौ दस डॉलर"],
  ["110.25", "money:2", "USD", "एक सौ दस डॉलर पच्चीस सेंट"],
  ["110.38", "money:2", "USD", "एक सौ दस डॉलर अड़तीस सेंट"],
  ["110.52", "money:2", "USD", "एक सौ दस डॉलर बावन सेंट"],
  ["500", "money:0", "INR", "पाँच सौ रुपये"],
  ["10.50", "money:2", "INR", "दस रुपये पचास पैसे"],
  ["100", "money:0", "EUR", "एक सौ यूरो"],
  ["50", "money:0", "GBP", "पचास पाउंड"],
  ["0.0025", "bp:0", "USD", "पच्चीस basis points"],
];

describe("WP-03 Verbalizer & lexicon", () => {
  it("covers ≥ 60 golden English number cases", () => {
    expect(EN_CASES.length).toBeGreaterThanOrEqual(60);
    for (const [exact, fmt, currency, expected] of EN_CASES) {
      expect(spokenNumber(exact, fmt, "en", currency)).toBe(expected);
    }
  });

  it("covers ≥ 60 golden Hindi number cases", () => {
    expect(HI_CASES.length).toBeGreaterThanOrEqual(60);
    for (const [exact, fmt, currency, expected] of HI_CASES) {
      expect(spokenNumber(exact, fmt, "hi", currency)).toBe(expected);
    }
  });

  it("applies en and hi lexicons whole-word and resolves [[term]]", async () => {
    const enLex = await loadLexicon(REPO_ROOT, "en");
    const hiLex = await loadLexicon(REPO_ROOT, "hi");

    expect(applyLexicon("LIBOR and SOFR in FRAs", enLex)).toBe("lie-bore and so-fer in F R As");
    expect(applyLexicon("LIBOR और SOFR", hiLex)).toBe("लाइबोर और सोफ़र");

    const out = verbalizeText(
      "Use [[nat_log]] with LIBOR.",
      "en",
      {},
      {
        nat_log: {
          id: "nat_log",
          term: "natural logarithm",
          definition: "Inverse of exp",
          say: "natural log",
        },
      },
      enLex,
    );
    expect(out).toBe("Use natural log with lie-bore.");
  });

  it("splits sentences respecting Hindi purna viram (।)", () => {
    expect(splitSentences("पहला वाक्य। दूसरा वाक्य।", "hi")).toEqual([
      "पहला वाक्य।",
      "दूसरा वाक्य।",
    ]);
    expect(splitSentences("First sentence. Second sentence!", "en")).toEqual([
      "First sentence.",
      "Second sentence!",
    ]);
  });

  it("leaves zero digits in spoken text for the entire Hull 4.2 example in both en and hi", async () => {
    const loaded = await loadLessonFile(EXAMPLE_LESSON);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;

    const lexEn = await loadLexicon(REPO_ROOT, "en");
    const lexHi = await loadLexicon(REPO_ROOT, "hi");
    const math = createMathBridge(EXAMPLE_LESSON, loaded.locator);
    const verbalizer = createVerbalizerBridge({ en: lexEn, hi: lexHi });
    const { values } = evaluateCalcs(EXAMPLE_LESSON, loaded.lesson, loaded.locator);
    expect(Object.keys(values).length).toBeGreaterThan(0);

    for (const lang of ["en", "hi"] as const) {
      const ir = compileLessonToIR(loaded.lesson, {
        lang,
        toolchainLockHash: "dev",
        math,
        verbalizer,
      });
      for (const scene of ir.scenes) {
        for (const seg of scene.segments) {
          if (seg.kind === "speech") {
            expect(/\d/.test(seg.spoken), `Digit left in ${lang} ${seg.id}: ${seg.spoken}`).toBe(
              false,
            );
          }
        }
      }
    }
  });
});
