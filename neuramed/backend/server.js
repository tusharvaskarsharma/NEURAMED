const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/medicines', require('./routes/medicineRoutes'));
// app.use('/api/donations', require('./routes/donationRoutes'));
app.use('/api/ocr', require('./routes/ocrRoutes'));

app.get('/', (req, res) => {
  res.send('NEURAMED API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
