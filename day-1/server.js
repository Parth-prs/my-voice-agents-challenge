const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(express.static('public'));

app.get('/api/agent', (req, res) => {
  res.json({
    message: 'Voice agent is ready!',
    status: 'connected',
    agent: 'Murf AI Voice Agent'
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎤 Day 1 - Murf Voice Agent running at http://localhost:${PORT}`);
  console.log('✅ Ready for voice conversations!');
});
