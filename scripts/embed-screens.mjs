import fs from 'node:fs/promises';
const screens={};
for(let n=13;n<=23;n++)screens[n]=await fs.readFile(`ui/screens/${n}.html`,'utf8');
await fs.writeFile('ui/screens-data.js',`window.ASTRA_SCREENS = ${JSON.stringify(screens)};\n`);
console.log(`Embedded ${Object.keys(screens).length} screens`);
