const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static('public'));

const DATA_DIR = path.join(__dirname, 'data');
const ARTWORKS_FILE = path.join(DATA_DIR, 'artworks.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

if (!fs.existsSync(ARTWORKS_FILE)) {
  fs.writeFileSync(ARTWORKS_FILE, JSON.stringify([]));
}

function readArtworks() {
  const data = fs.readFileSync(ARTWORKS_FILE, 'utf8');
  return JSON.parse(data);
}

function writeArtworks(artworks) {
  fs.writeFileSync(ARTWORKS_FILE, JSON.stringify(artworks, null, 2));
}

app.get('/api/artworks', (req, res) => {
  const artworks = readArtworks();
  res.json(artworks.map(a => ({ id: a.id, name: a.name, createdAt: a.createdAt })));
});

app.get('/api/artworks/:id', (req, res) => {
  const artworks = readArtworks();
  const artwork = artworks.find(a => a.id === req.params.id);
  if (!artwork) {
    return res.status(404).json({ error: '作品不存在' });
  }
  res.json(artwork);
});

app.post('/api/artworks', (req, res) => {
  const { name, pixels, palette, width, height } = req.body;
  
  if (!name || !pixels || !width || !height) {
    return res.status(400).json({ error: '缺少必要字段' });
  }

  const artworks = readArtworks();
  const id = Date.now().toString();
  const newArtwork = {
    id,
    name,
    pixels,
    palette: palette || [],
    width,
    height,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  artworks.push(newArtwork);
  writeArtworks(artworks);
  res.json(newArtwork);
});

app.put('/api/artworks/:id', (req, res) => {
  const { name, pixels, palette, width, height } = req.body;
  const artworks = readArtworks();
  const index = artworks.findIndex(a => a.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: '作品不存在' });
  }

  artworks[index] = {
    ...artworks[index],
    name: name || artworks[index].name,
    pixels: pixels || artworks[index].pixels,
    palette: palette || artworks[index].palette,
    width: width || artworks[index].width,
    height: height || artworks[index].height,
    updatedAt: new Date().toISOString()
  };

  writeArtworks(artworks);
  res.json(artworks[index]);
});

app.delete('/api/artworks/:id', (req, res) => {
  let artworks = readArtworks();
  artworks = artworks.filter(a => a.id !== req.params.id);
  writeArtworks(artworks);
  res.json({ success: true });
});

app.listen(PORT, () => {
      console.log(`像素图标编辑器服务器运行在 http://localhost:${PORT}`);
  });
