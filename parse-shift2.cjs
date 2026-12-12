const fs = require('fs');
const lh = JSON.parse(fs.readFileSync('lighthouse-final.json', 'utf8'));
const audit = lh.audits['layout-shifts'];
console.log(JSON.stringify(audit.details, null, 1).slice(0, 4000));
const clsAudit = lh.audits['cumulative-layout-shift'];
console.log('\nCLS audit details:', JSON.stringify(clsAudit.details).slice(0, 1500));
