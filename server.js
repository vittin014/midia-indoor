const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '../public')));

// 🚨 Certifique-se de que essas pastas existem!
const pastaImagens = path.join(__dirname, '../public/assets/imagens');
const pastaVideos = path.join(__dirname, '../public/assets/videos');

// Multer para imagens
const uploadImagem = multer({
  storage: multer.diskStorage({
    destination: pastaImagens,
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
  })
});

// Multer para vídeos
const uploadVideo = multer({
  storage: multer.diskStorage({
    destination: pastaVideos,
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
  })
});

// Rota de upload de imagem
app.post('/upload/imagem', uploadImagem.single('arquivo'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Nenhum arquivo enviado.' });
  res.json({ message: 'Imagem enviada com sucesso!' });
});

// Rota de upload de vídeo
app.post('/upload/video', uploadVideo.single('arquivo'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Nenhum arquivo enviado.' });
  res.json({ message: 'Vídeo enviado com sucesso!' });
});

// Rota de notícias
app.get('/api/noticias', (req, res) => {
  db.all('SELECT * FROM noticias ORDER BY data DESC LIMIT 5', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Rota para pegar o vídeo mais recente
app.get('/api/video-recente', (req, res) => {
  fs.readdir(pastaVideos, (err, files) => {
    if (err || !files.length) {
      return res.status(404).json({ error: 'Nenhum vídeo encontrado.' });
    }

    // Ordenar os arquivos por timestamp (assumindo Date.now() no nome)
    const sorted = files.sort((a, b) => {
      const timeA = parseInt(a.split('-')[0]);
      const timeB = parseInt(b.split('-')[0]);
      return timeB - timeA;
    });

    // Retorna o caminho público do vídeo mais recente
    res.json({ video: `/assets/videos/${sorted[0]}` });
  });
});


// Iniciar servidor
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
});

