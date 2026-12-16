const fs = require('fs');
fs.writeFileSync('test_out2.txt', 'Hello from Electron Node: ' + process.version);
