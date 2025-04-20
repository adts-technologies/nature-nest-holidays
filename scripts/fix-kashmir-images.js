const https = require('https');
const fs = require('fs');
const path = require('path');

// Create directory if it doesn't exist
const dir = path.join(__dirname, '../public/images/experiences');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// More reliable high-quality Kashmir-specific images 
const images = [
  {
    name: 'mountain.jpg',
    url: 'https://wallpaperaccess.com/full/1124801.jpg',
    description: 'Gulmarg snow mountains in Kashmir'
  },
  {
    name: 'beach.jpg',
    url: 'https://wallpaperaccess.com/full/1896684.jpg',
    description: 'Dal Lake houseboats in Kashmir'
  },
  {
    name: 'forest.jpg',
    url: 'https://wallpaperaccess.com/full/1124774.jpg',
    description: 'Pahalgam forests in Kashmir'
  },
  {
    name: 'desert.jpg',
    url: 'https://wallpaperaccess.com/full/1433028.jpg',
    description: 'Ladakh desert landscape near Kashmir'
  }
];

// Download images with better error handling
async function downloadImages() {
  for (const image of images) {
    const filePath = path.join(dir, image.name);
    
    try {
      console.log(`Downloading ${image.name} - ${image.description}...`);
      
      const file = fs.createWriteStream(filePath);
      
      await new Promise((resolve, reject) => {
        https.get(image.url, response => {
          if (response.statusCode !== 200) {
            reject(new Error(`Failed to download image: ${response.statusCode} ${response.statusMessage}`));
            return;
          }
          
          response.pipe(file);
          
          file.on('finish', () => {
            file.close();
            console.log(`✓ Successfully downloaded ${image.name}`);
            resolve();
          });
        }).on('error', err => {
          fs.unlink(filePath, () => {});
          reject(err);
        });
      });
    } catch (error) {
      console.error(`Error downloading ${image.name}: ${error.message}`);
    }
  }
}

downloadImages().then(() => {
  console.log('All downloads completed!');
}); 