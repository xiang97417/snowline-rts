// Build-time: embed repo-root index.html into the APK bundle (offline play).
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/../../index.html', 'utf8');
fs.writeFileSync(__dirname + '/../gameHtml.js',
  'export default ' + JSON.stringify(html) + ';\n');
console.log('embedded index.html bytes:', html.length);
