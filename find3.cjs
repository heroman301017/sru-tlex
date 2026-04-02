const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

const regex = /staffCount.{0,500}/g;
let match;
while ((match = regex.exec(data)) !== null) {
  if (match[0].includes('input') || match[0].includes('onChange')) {
    console.log(match[0]);
    console.log('---');
  }
}
