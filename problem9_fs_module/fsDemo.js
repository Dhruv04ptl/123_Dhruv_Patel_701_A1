const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'demo.txt');
fs.writeFileSync(filePath, 'Hello from fs module\n');
console.log('File written');

const content = fs.readFileSync(filePath, 'utf8');
console.log(content);

fs.appendFileSync(filePath, 'Added by dhruv\n');
console.log('File appended');

const stats = fs.statSync(filePath);
console.log('File size:', stats.size);
