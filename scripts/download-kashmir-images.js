const https = require('https');
const fs = require('fs');
const path = require('path');

// Create directory if it doesn't exist
const dir = path.join(__dirname, '../public/images/experiences');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Kashmir-specific images for each experience category
const kashmir_images = [
  {
    name: 'mountain.jpg',
    url: 'https://images.unsplash.com/photo-1580397581415-4c1a377888c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Gulmarg mountains in Kashmir'
  },
  {
    name: 'beach.jpg',
    url: 'https://images.unsplash.com/photo-1576177713516-e1e78dcb78d2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Dal Lake in Kashmir'
  },
  {
    name: 'forest.jpg',
    url: 'https://images.unsplash.com/photo-1584504901048-0b6a5a8a63e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Pahalgam forests in Kashmir'
  },
  {
    name: 'desert.jpg',
    url: 'https://images.unsplash.com/photo-1504091120522-0a5883a15d5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Ladakh desert landscape near Kashmir'
  }
];

// Download Kashmir-specific images
kashmir_images.forEach(image => {
  const filePath = path.join(dir, image.name);
  const file = fs.createWriteStream(filePath);
  
  https.get(image.url, response => {
    response.pipe(file);
    
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${image.name} - ${image.description}`);
    });
  }).on('error', err => {
    fs.unlink(filePath);
    console.error(`Error downloading ${image.name}: ${err.message}`);
  });
}); 