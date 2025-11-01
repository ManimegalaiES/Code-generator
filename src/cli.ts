#!/usr/bin/env ts-node

import { Command } from "commander";
import fs from "fs";
import path from "path";
import { generateCode } from "./generator.js";

const program = new Command();

program
  .name("llm-codegen")
  .description("🧠 CLI Code Generator powered by LLMs")
  .argument("<prompt>", "Prompt describing the code you want")
  .option("-l, --lang <language>", "Specify programming language (e.g. python, javascript)")
  .option("-s, --save", "Save output to file")
  .action(async (prompt, options) => {
    try {
      console.log("🧠 Generating code, please wait...\n");
      const code = await generateCode(prompt, options.lang);

      console.log("✅ Code Generated:\n");
      console.log(code);

      if (options.save) {
        const outDir = "output";
        if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
        const file = path.join(outDir, `codegen_${Date.now()}.txt`);
        fs.writeFileSync(file, code);
        console.log(`\n💾 Saved to ${file}`);
      }
    } catch (err: any) {
      console.error("❌ Error:", err.message);
    }
  });

program.parse();
