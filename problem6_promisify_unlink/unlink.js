const fs = require('fs');

function unlinkFile(filePath) {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) reject(err);
      else resolve('File deleted successfully');
    });
  });
}

const tempFile = __dirname + '/temp.txt';
fs.writeFileSync(tempFile, 'temporary file');

unlinkFile(tempFile)
  .then((msg) => console.log(msg))
  .catch((err) => console.log('Error: ' + err.message));
