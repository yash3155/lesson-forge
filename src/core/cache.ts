import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export class FileCache {
  constructor(private readonly rootDir: string) {}

  pathFor(kind: string, sha256: string, ext: string): string {
    const normalizedExt = ext.startsWith(".") ? ext.slice(1) : ext;
    return path.join(this.rootDir, kind, `${sha256}.${normalizedExt}`);
  }

  has(kind: string, sha256: string, ext: string): boolean {
    return existsSync(this.pathFor(kind, sha256, ext));
  }

  async get(kind: string, sha256: string, ext: string): Promise<Buffer | null> {
    const target = this.pathFor(kind, sha256, ext);
    if (!existsSync(target)) {
      return null;
    }
    return readFile(target);
  }

  async put(kind: string, sha256: string, ext: string, data: Buffer | string): Promise<string> {
    const target = this.pathFor(kind, sha256, ext);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, data);
    return target;
  }
}
