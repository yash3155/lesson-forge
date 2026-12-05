import { describe, expect, it } from "vitest";
import { buildProgram } from "../../src/cli/index.js";
import { checkNodeVersion, parsePythonVersion } from "../../src/cli/doctor.js";

describe("CLI and doctor", () => {
  it("registers all 7 core commands", () => {
    const program = buildProgram();
    const names = program.commands.map((c) => c.name());
    expect(names).toEqual(
      expect.arrayContaining(["setup", "doctor", "check", "prepare", "build", "review", "package"]),
    );
  });

  it("validates supported Node versions", () => {
    expect(checkNodeVersion("22.11.0").ok).toBe(true);
    expect(checkNodeVersion("24.22.2").ok).toBe(true);
    expect(checkNodeVersion("20.18.0").ok).toBe(false);
  });

  it("parses Python version output", () => {
    expect(parsePythonVersion("Python 3.12.10")).toEqual({
      major: 3,
      minor: 12,
      raw: "3.12.10",
    });
    expect(parsePythonVersion("not python")).toBeNull();
  });
});
