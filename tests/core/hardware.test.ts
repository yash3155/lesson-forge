import { describe, expect, it } from "vitest";
import {
  buildEncoderArgs,
  detectHardwareProfile,
  pickBestEncoder,
} from "../../src/core/hardware.js";

describe("Hardware & GPU acceleration profile", () => {
  it("prioritizes hardware encoders NVENC > QSV > AMF > libx264", () => {
    expect(pickBestEncoder("V..... h264_nvenc\nV..... h264_qsv\nV..... libx264")).toBe("h264_nvenc");
    expect(pickBestEncoder("V..... h264_qsv\nV..... libx264")).toBe("h264_qsv");
    expect(pickBestEncoder("V..... h264_amf\nV..... libx264")).toBe("h264_amf");
    expect(pickBestEncoder("V..... libx264")).toBe("libx264");
  });

  it("builds valid hardware accel and encoder flags for QSV and NVENC", () => {
    const qsv = buildEncoderArgs("h264_qsv", 20);
    expect(qsv.hwaccel).toEqual(["-hwaccel", "qsv"]);
    expect(qsv.encode).toContain("h264_qsv");

    const nvenc = buildEncoderArgs("h264_nvenc", 20);
    expect(nvenc.hwaccel).toEqual(["-hwaccel", "cuda"]);
    expect(nvenc.encode).toContain("h264_nvenc");
  });

  it("detects CPU concurrency and GPU GL backend for the host", async () => {
    const profile = await detectHardwareProfile();
    expect(profile.cpuCores).toBeGreaterThanOrEqual(1);
    expect(profile.remotionConcurrency).toBeGreaterThanOrEqual(2);
    expect(["angle", "vulkan", "egl", "swangle"]).toContain(profile.remotionGl);
  });
});
