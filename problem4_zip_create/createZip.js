const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const folderToZip = path.join(__dirname, 'sampleFolder');
const outputZip = path.join(__dirname, 'sampleFolder.zip');

if (!fs.existsSync(folderToZip)) {
  fs.mkdirSync(folderToZip, { recursive: true });
  fs.writeFileSync(path.join(folderToZip, 'hello.txt'), 'Hello from dhruv');
}

const zip = new AdmZip();
zip.addLocalFile(path.join(folderToZip, 'hello.txt'));
zip.writeZip(outputZip);

console.log('Compressed zip file created at ' + outputZip);
