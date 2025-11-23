const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3002;

app.use(express.json());
app.use(express.static('public'));

let currentOrder = {
  drinkType: "",
  size: "",
  milk: "",
  extras: [],
  name: ""
};

app.get('/api/agent', (req, res) => {
  res.json({
    message: 'Coffee Barista Ready!',
    status: 'connected'
  });
});

app.get('/api/order', (req, res) => {
  res.json(currentOrder);
});

app.post('/api/order', (req, res) => {
  currentOrder = { ...currentOrder, ...req.body };
  res.json(currentOrder);
});

app.post('/api/complete-order', (req, res) => {
  const timestamp = new Date().toISOString();
  const orderId = Date.now();
  const finalOrder = { ...currentOrder, timestamp, orderId };
  
  // Create orders directory
  const ordersDir = path.join(__dirname, 'orders');
  if (!fs.existsSync(ordersDir)) {
    fs.mkdirSync(ordersDir);
  }
  
  // Save individual order file
  const fileName = `order_${orderId}_${currentOrder.name || 'customer'}.json`;
  const filePath = path.join(ordersDir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(finalOrder, null, 2));
  
  // Reset order
  currentOrder = { drinkType: "", size: "", milk: "", extras: [], name: "" };
  
  res.json({ success: true, order: finalOrder, fileName });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`☕ Coffee Barista running at http://localhost:${PORT}`);
});
