import {readFileSync} from 'node:fs';
import {parseHex,hex,contrast,repair} from './contrast.mjs';
const path=process.argv[2];
if (!path) {console.error('Usage: node review.mjs pairs.csv');process.exit(2);}
const lines=readFileSync(path,'utf8').trim().split(/\r?\n/);
if (lines.shift()?.trim() !== 'foreground,background') throw new Error('Expected foreground,background header.');
const rows=lines.map((line,i)=>{
  const cells=line.split(',').map(v=>v.trim());
  if(cells.length!==2) throw new Error('Invalid row '+(i+2));
  const fg=parseHex(cells[0]),bg=parseHex(cells[1]),fixed=repair(fg,bg);
  return [hex(fg),hex(bg),contrast(fg,bg).toFixed(3),fixed?hex(fixed):'',fixed?contrast(fixed,bg).toFixed(3):''].join(',');
});
console.log(['foreground,background,contrast,suggested,suggested_contrast',...rows].join('\n'));
