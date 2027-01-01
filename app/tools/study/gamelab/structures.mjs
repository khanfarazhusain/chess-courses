// The signs of the pawn structures in study/walk.js must be the same as in midscan.py: prints one line per position (stdin: FENs).   node structures.mjs URL < fens
import { chromium } from 'playwright'; import fs from 'fs'; const fens = fs.readFileSync(0, 'utf8').trim().split('\n'), b = await chromium.launch(), p = await b.newPage(); await p.goto(process.argv[2]); await p.waitForFunction(() => window.Walk);
console.log((await p.evaluate(f => f.map(x => ['w', 'b'].map(c => Walk.structures(x, c).join()).join('|')), fens)).join('\n')); await b.close();
