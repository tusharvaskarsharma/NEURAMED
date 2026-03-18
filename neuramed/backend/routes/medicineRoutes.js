const express = require('express');
const router = express.Router();

// Mock endpoints for medicines
router.post('/uploadMedicine', (req, res) => {
  res.json({ message: 'Medicine image uploaded and OCR initiated' });
});

router.get('/getMedicines', (req, res) => {
  res.json({ message: 'List of medicines retrieved' });
});

router.delete('/deleteMedicine/:id', (req, res) => {
  res.json({ message: `Medicine ${req.params.id} deleted` });
});

module.exports = router;
