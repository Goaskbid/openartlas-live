import fs from 'node:fs/promises';
import path from 'node:path';
const files = ['index.html','privacy.html','disclaimer.html','media-policy.html','impressum.html','advertise.html'];
const errors = [];
for (const file of files) {
  const html = await fs.readFile(file, 'utf8');
  const hrefs = [...html.matchAll(/href=["']([^"']*)["']/gi)].map(m => m[1]);
  for (const href of hrefs) {
    if (!href || href === '#' || href.startsWith('javascript:') || /TODO|placeholder|example\.com/i.test(href)) errors.push(`${file}: bad href ${href}`);
    if (href.startsWith('./') && !href.includes('#')) {
      const target = href.split('#')[0];
      if (target && !await exists(path.join(process.cwd(), target))) errors.push(`${file}: missing internal link ${href}`);
    }
  }
  if (/TODO|dead link|lorem ipsum|media kit strings|saved on this device/i.test(html)) errors.push(`${file}: contains launch placeholder language`);
}
const src = await fs.readFile('src/main.js','utf8');
if (/saved on this device|Soft launch model/i.test(src)) errors.push('src/main.js: old rating copy present');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('link and placeholder checks passed');
async function exists(p){try{await fs.access(p);return true;}catch{return false;}}
