const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

const regex = /Au.{0,300}/g;
let match;
while ((match = regex.exec(data)) !== null) {
  if (match[0].includes('onChange') || match[0].includes('staffCount')) {
    console.log(match[0]);
    console.log('---');
  }
}
