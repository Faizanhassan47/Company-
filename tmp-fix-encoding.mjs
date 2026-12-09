import fs from 'node:fs';

const path = 'src/pages/ServicesPage/ServicesPage.tsx';
let s = fs.readFileSync(path, 'utf8');

// Fix broken arrow mojibake in specialist links
s = s.replace(
  /<span aria-hidden="true">[\s\S]*?<\/span>/g,
  '<span aria-hidden="true">→</span>'
);

// Fix common UTF-8 mojibake for apostrophes (â€™ / Ã¢â‚¬â„¢)
s = s.replace(/â€™/g, "'");
s = s.replace(/Ã¢â‚¬â„¢/g, "'");
s = s.replace(/â€”/g, '—');
s = s.replace(/Ã¢â‚¬â€/g, '—');

fs.writeFileSync(path, s, 'utf8');

const arrowOk = s.includes('aria-hidden="true">→</span>');
const aposOk = s.includes("you're") && s.includes("We'll");
console.log({ arrowOk, aposOk });
