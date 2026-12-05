import type { LessonIR, TimelineIR } from "../lesson/ir.js";

function formatChapterTimestamp(ms: number): string {
  const totalSec = Math.floor(Math.max(0, ms) / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function generateChaptersTxt(ir: LessonIR, timeline: TimelineIR): string {
  const sceneMap = new Map(timeline.scenes.map((s) => [s.id, s]));
  const lines: string[] = [];

  for (const sec of ir.sections) {
    const firstSceneId = sec.sceneIds[0];
    const sceneTL = firstSceneId ? sceneMap.get(firstSceneId) : undefined;
    const startMs = sceneTL ? Math.round((sceneTL.startFrame * 1000) / timeline.fps) : 0;
    lines.push(`${formatChapterTimestamp(startMs)} ${sec.number} ${sec.title}`);
  }
  return lines.join("\n") + "\n";
}
