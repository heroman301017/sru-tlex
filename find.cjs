const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

let pos = 0;
while ((pos = data.indexOf('staffCount', pos + 1)) !== -1) {
  console.log(data.substring(Math.max(0, pos - 100), Math.min(data.length, pos + 100)));
  console.log('---');
}
