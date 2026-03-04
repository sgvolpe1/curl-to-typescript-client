#!/usr/bin/env node
import * as fs from 'fs';
import * as readline from 'readline';
import { parseCurl } from './parser';
import { generateFullSDK } from './generator';

async function main() {
  let input = process.argv.slice(2).join(' ');
  if (!input && process.stdin.isTTY) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    input = await new Promise<string>(resolve => {
      rl.question('Pegá el comando curl: ', ans => { rl.close(); resolve(ans); });
    });
  } else if (!input && !process.stdin.isTTY) {
    input = fs.readFileSync(0, 'utf-8');
  }
  if (!input.trim()) {
    console.error('Uso: curl-to-ts "curl https://api.com/users"');
    process.exit(1);
  }
  try {
    const parsed = parseCurl(input);
    const sdk = generateFullSDK(parsed);
    const outFile = process.argv.includes('-o') ? process.argv[process.argv.indexOf('-o') + 1] : null;
    if (outFile) {
      fs.writeFileSync(outFile, sdk);
      console.log(`✓ SDK generado en ${outFile}`);
    } else {
      console.log(sdk);
    }
  } catch (e) {
    console.error('Error:', (e as Error).message);
    process.exit(1);
  }
}

main();
