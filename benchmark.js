// Jalankan dari root proyek dengan node benchmark.js
const {measure} = require('./hanoi.js');
const os = require('node:os');
const fs = require('node:fs');
const rows = [];
for(let n=1;n<=20;n++) rows.push(measure(n));
const env = {node:process.version, platform:os.platform(), arch:os.arch(), cpu:os.cpus()[0]?.model};
console.log(env);
console.table(rows.map(({samples,...row})=>row));
fs.mkdirSync('data',{recursive:true});
fs.writeFileSync('data/hasil.js','const acuan = '+JSON.stringify({env,rows},null,2)+';\n');
const csv = ['n,langkah,batch,iteratif_ms,rekursif_ms',...rows.map(r=>
  [r.n,r.moves,r.batch,r.iteratif,r.rekursif].join(','))];
fs.writeFileSync('data/median.csv',csv.join('\n')+'\n');
