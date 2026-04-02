const fs = require('fs');
const data = fs.readFileSync('./data.js', 'utf8');

const vehiclesMatch = data.match(/const [a-zA-Z0-9_]+=(\[\{id:"bus1",name:"รถบัส".*?\])/);
const scheduleMatch = data.match(/(\[\{id:"1",date:"2026-04-06".*?\}\])/);
const matchesMatch = data.match(/(\[\{id:"m1",date:"2026-04-06".*?\}\])/);

if (vehiclesMatch) {
  fs.writeFileSync('./vehicles.json', vehiclesMatch[1]);
}
if (scheduleMatch) {
  fs.writeFileSync('./schedules.json', scheduleMatch[1]);
}
if (matchesMatch) {
  fs.writeFileSync('./matches.json', matchesMatch[1]);
}
console.log("Extracted");
