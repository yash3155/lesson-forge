export type LogLevel = "debug" | "info" | "warn" | "error";

export interface Logger {
  debug(msg: string): void;
  info(msg: string): void;
  warn(msg: string): void;
  error(msg: string): void;
}

export function createLogger(options: { quiet?: boolean; verbose?: boolean } = {}): Logger {
  const quiet = options.quiet ?? false;
  const verbose = options.verbose ?? false;

  return {
    debug(msg: string): void {
      if (verbose && !quiet) {
        console.debug(`[debug] ${msg}`);
      }
    },
    info(msg: string): void {
      if (!quiet) {
        console.log(msg);
      }
    },
    warn(msg: string): void {
      if (!quiet) {
        console.warn(`[warn] ${msg}`);
      }
    },
    error(msg: string): void {
      console.error(`[error] ${msg}`);
    },
  };
}
