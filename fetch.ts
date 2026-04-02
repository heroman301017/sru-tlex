import https from 'https';

https.get('https://sru-transport-codelex-phr.vercel.app/assets/index-BzbjZ9Li.js', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    // Try to find the data arrays
    const vehiclesMatch = data.match(/VEHICLES=\[(.*?)\]/);
    const scheduleMatch = data.match(/INITIAL_SCHEDULE=\[(.*?)\]/);
    const matchesMatch = data.match(/INITIAL_MATCHES=\[(.*?)\]/);
    
    // Sometimes variables are minified, let's search for some known strings
    const vanMatch = data.match(/id:"van1",name:"รถตู้ \(คันที่ 1\)"(.*?)\}/g);
    
    console.log("Found VEHICLES:", vehiclesMatch ? "Yes" : "No");
    console.log("Found INITIAL_SCHEDULE:", scheduleMatch ? "Yes" : "No");
    console.log("Found INITIAL_MATCHES:", matchesMatch ? "Yes" : "No");
    
    // Let's just extract a chunk of the file around "รถบัส"
    const index = data.indexOf('รถบัส');
    if (index !== -1) {
      console.log("Data around 'รถบัส':");
      console.log(data.substring(index - 100, index + 2000));
    }
  });
});
