import { NextResponse } from 'next/server';
import vision from '@google-cloud/vision';

// Configure Google Cloud Vision client
// Note: This requires GOOGLE_APPLICATION_CREDENTIALS in your .env pointing to a service account JSON file
let visionClient = null;
try {
  visionClient = new vision.ImageAnnotatorClient();
} catch (error) {
  console.warn("Google Vision API not fully configured yet. Running in mock fallback mode.");
}

// Basic parsing logic to find Medicine Name, Batch No, and Expiry from unstructured OCR text
const parseMedicineText = (text) => {
  const result = { name: "", batch: "", expiry: "" };
  const lines = text.split('\n').filter(l => l.trim().length > 0);

  // Regex patterns
  const expiryRegex = /(?:EXP|Exp\.?\s*Date|Expiry|Use Before)?\s*[:\-\.]?\s*(\d{2}[\/\-\.]\d{2,4}|\d{2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4}|\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i;
  const batchRegex = /(?:BATCH|B\.\s*No\.?|LOT|B\.)\s*[:\-\.]?\s*([A-Za-z0-9\-]+)/i;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (!result.expiry) {
      const expMatch = line.match(expiryRegex);
      if (expMatch) result.expiry = expMatch[1];
    }
    if (!result.batch) {
      const bgMatch = line.match(batchRegex);
      if (bgMatch) result.batch = bgMatch[1];
    }

    if (!result.name && line.length > 3 && !line.match(expiryRegex) && !line.match(batchRegex) && !line.match(/^[0-9\W]+$/)) {
      if (i < 3) result.name = line;
    }
  }

  return result;
};

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('image');
    
    if (!file) {
      return NextResponse.json({ error: 'No image uploaded.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Fallback Mock Logic if GCP is not configured properly yet
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || !visionClient) {
        console.log("Using Mock OCR (GCP not configured)");
        // Add artificial delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        return NextResponse.json({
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
        image: { content: buffer }
    });
    
    const detections = result.textAnnotations;
    
    if (!detections || detections.length === 0) {
      return NextResponse.json({ error: 'No text could be found in the image.' }, { status: 400 });
    }

    const fullText = detections[0].description;
    const extractedData = parseMedicineText(fullText);

    return NextResponse.json({
      success: true,
      data: extractedData,
      rawText: fullText
    });

  } catch (error) {
    console.error('OCR Error:', error);
    return NextResponse.json({ error: 'Failed to process image OCR.', details: error.message }, { status: 500 });
  }
}
