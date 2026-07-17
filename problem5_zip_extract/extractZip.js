const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const sourceZip = path.join(__dirname, '..', 'problem4_zip_create', 'sampleFolder.zip');
const outputDir = path.join(__dirname, 'extracted');

if (!fs.existsSync(sourceZip)) {
  console.log('No zip file found. Run Problem 4 first.');
  process.exit(0);
}

fs.mkdirSync(outputDir, { recursive: true });
const zip = new AdmZip(sourceZip);
zip.extractAllTo(outputDir, true);
console.log('Zip file extracted to ' + outputDir);
