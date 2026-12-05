export function audioPostArgs(
  narrationWav: string,
  outWav: string,
  musicBedWav?: string,
): string[] {
  if (musicBedWav) {
    return [
      "-y",
      "-i",
      narrationWav,
      "-i",
      musicBedWav,
      "-filter_complex",
      "[0:a]highpass=f=80,deesser[voice];[1:a]volume=-28dB[bed];[bed][voice]sidechaincompress=threshold=0.02:ratio=6[ducked];[voice][ducked]amix=inputs=2:duration=first,loudnorm=I=-16:TP=-1:LRA=11[out]",
      "-map",
      "[out]",
      "-ar",
      "48000",
      "-ac",
      "2",
      outWav,
    ];
  }
  return [
    "-y",
    "-i",
    narrationWav,
    "-af",
    "highpass=f=80,deesser,loudnorm=I=-16:TP=-1:LRA=11",
    "-ar",
    "48000",
    "-ac",
    "2",
    outWav,
  ];
}
