#!/usr/bin/env node
import { buildProgram } from "../dist/src/cli/index.js";

await buildProgram().parseAsync(process.argv);
