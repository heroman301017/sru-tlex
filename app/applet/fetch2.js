const https = require('https');
const fs = require('fs');

https.get('https://sru-transport-codelex-phr.vercel.app/assets/index-BzbjZ9Li.js', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('/app/applet/data.js', data);
    console.log("Done");
  });
});
