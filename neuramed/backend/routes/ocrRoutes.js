const express = require('express');
const multer = require('multer');
const router = express.Router();
const vision = require('@google-cloud/vision');
require('dotenv').config();

// Configure Google Cloud Vision client
// Note: This requires GOOGLE_APPLICATION_CREDENTIALS in your .env pointing to a service account JSON file
let visionClient;
try {
  visionClient = new vision.ImageAnnotatorClient();
} catch (error) {
  console.warn("Google Vision API not fully configured yet. Running in mock fallback mode.");
}

// Set up multer for memory storage (we'll send the buffer directly to Google Vision)
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  }
});

// Basic parsing logic to find Medicine Name, Batch No, and Expiry from unstructured OCR text
const parseMedicineText = (text) => {
  const result = {
    name: "",
    batch: "",
    expiry: ""
  };

  const lines = text.split('\n').filter(l => l.trim().length > 0);

  // 1. Look for Expiry Date (common patterns: EXP, Exp. Date, mm/yy, mm/yyyy, dd/mm/yyyy)
  const expiryRegex = /(?:EXP|Exp\.?\s*Date|Expiry|Use Before)?\s*[:\-\.]?\s*(\d{2}[\/\-\.]\d{2,4}|\d{2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4}|\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i;
  
  // 2. Look for Batch Number (common patterns: BATCH, B., Lot, B.No.)
  const batchRegex = /(?:BATCH|B\.\s*No\.?|LOT|B\.)\s*[:\-\.]?\s*([A-Za-z0-9\-]+)/i;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check Expiry
    if (!result.expiry) {
      const expMatch = line.match(expiryRegex);
      if (expMatch) result.expiry = expMatch[1];
    }

    // Check Batch
    if (!result.batch) {
      const bgMatch = line.match(batchRegex);
      if (bgMatch) result.batch = bgMatch[1];
    }

    // Try to guess Name (often the largest text or first few lines that aren't pure numbers/dates)
    // A very naive heuristic: first line longer than 3 chars that isn't a date or batch
    if (!result.name && line.length > 3 && !line.match(expiryRegex) && !line.match(batchRegex) && !line.match(/^[0-9\W]+$/)) {
        // Typically medicine names are uppercase or Title Case
        if (i < 3) {
            result.name = line;
        }
    }
  }

  return result;
};


// The OCR Route
router.post('/scan', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded.' });
    }

    // Fallback Mock Logic if GCP is not configured properly yet
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || !visionClient) {
        console.log("Using Mock OCR (GCP not configured)");
        // Add artificial delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        return res.json({
            success: true,
            data: {
                name: "Mock Amoxicillin 500mg",
                batch: "MOCK-BATCH-123",
                expiry: "2025-12-31"
            },
            rawText: "MOCK AMOXICILLIN 500MG\nBATCH: MOCK-BATCH-123\nEXPIRATION: 12/2025\nKeep out of reach of children."
        });
    }

    // Call Google Cloud Vision API
    const [result] = await visionClient.textDetection({
        image: { content: req.file.buffer }
    });
    
    const detections = result.textAnnotations;
    
    if (!detections || detections.length === 0) {
      return res.status(400).json({ error: 'No text could be found in the image.' });
    }

    // The first element contains the full continuous text
    const fullText = detections[0].description;
    
    // Pass to our parsing engine
    const extractedData = parseMedicineText(fullText);

    res.json({
      success: true,
      data: extractedData,
      rawText: fullText
    });

  } catch (error) {
    console.error('OCR Error:', error);
    res.status(500).json({ error: 'Failed to process image OCR.', details: error.message });
  }
});

module.exports = router;
