/* eslint-disable @typescript-eslint/no-require-imports */
const Jimp = require('jimp');
const path = require('path');

const imagePath = path.join(__dirname, 'public', 'images', 'logo.png');
const outPath = path.join(__dirname, 'public', 'images', 'logo_transparent.png');

async function removeWhiteBg() {
  try {
    const image = await Jimp.read(imagePath);
    
    // Replace anything that is nearly white with transparent
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      if (r > 200 && g > 200 && b > 200) {
        this.bitmap.data[idx + 3] = 0; // Alpha
      }
    });

    await image.writeAsync(outPath);
    console.log('Background removed successfully: logo_transparent.png');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

removeWhiteBg();
