const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

const regex = /staffCount.{0,200}/g;
let match;
while ((match = regex.exec(data)) !== null) {
  console.log(match[0]);
  console.log('---');
}
