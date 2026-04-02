const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

const regex = /Au\(/g;
let match;
while ((match = regex.exec(data)) !== null) {
  const pos = match.index;
  console.log(data.substring(Math.max(0, pos - 100), Math.min(data.length, pos + 200)));
  console.log('---');
}
