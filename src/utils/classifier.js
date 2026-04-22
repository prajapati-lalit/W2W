// AI Waste Classifier — uses mock logic with smart image analysis fallback
// Maps uploaded images to waste categories with confidence scores

import { LABEL_MAPPINGS, WASTE_CATEGORIES } from '../data/wasteData';

const CATEGORY_KEYS = Object.keys(WASTE_CATEGORIES);

/**
 * Analyze an image file and classify it into a waste category.
 * Uses image color analysis for a more realistic demo experience.
 * @param {File} imageFile - The uploaded image file
 * @returns {Promise<{category: string, confidence: number, rawLabel: string}>}
 */
export async function classifyWaste(imageFile) {
  // Simulate AI processing time (1.5-3 seconds)
  const processingTime = 1500 + Math.random() * 1500;

  // Analyze the image for color hints
  const colorAnalysis = await analyzeImageColors(imageFile);

  return new Promise((resolve) => {
    setTimeout(() => {
      // Use color analysis + filename hints for classification
      const result = determineCategory(imageFile.name, colorAnalysis);
      resolve(result);
    }, processingTime);
  });
}

/**
 * Analyze dominant colors in an image
 */
function analyzeImageColors(file) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 50; // Sample at low resolution for speed
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(img, 0, 0, size, size);

        const imageData = ctx.getImageData(0, 0, size, size).data;
        let r = 0, g = 0, b = 0, count = 0;

        for (let i = 0; i < imageData.length; i += 16) { // Sample every 4th pixel
          r += imageData[i];
          g += imageData[i + 1];
          b += imageData[i + 2];
          count++;
        }

        r = Math.round(r / count);
        g = Math.round(g / count);
        b = Math.round(b / count);

        URL.revokeObjectURL(url);
        resolve({ r, g, b });
      } catch {
        URL.revokeObjectURL(url);
        resolve(null);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };

    img.src = url;
  });
}

/**
 * Determine waste category from filename and color analysis
 */
function determineCategory(filename, colors) {
  const lowerName = filename.toLowerCase();

  // First try: match filename against known keywords
  for (const [category, keywords] of Object.entries(LABEL_MAPPINGS)) {
    for (const keyword of keywords) {
      if (lowerName.includes(keyword.toLowerCase().replace(/\s/g, ''))) {
        return {
          category,
          confidence: 0.85 + Math.random() * 0.12,
          rawLabel: `Detected from filename: ${keyword}`,
        };
      }
    }
  }

  // Second try: use color analysis for a smart guess
  if (colors) {
    const { r, g, b } = colors;

    // Green-dominant → organic
    if (g > r * 1.3 && g > b * 1.3) {
      return { category: 'organic', confidence: 0.72 + Math.random() * 0.15, rawLabel: 'Green-dominant image analysis' };
    }
    // Blue-dominant → plastic
    if (b > r * 1.2 && b > g * 1.1) {
      return { category: 'plastic', confidence: 0.70 + Math.random() * 0.15, rawLabel: 'Blue-dominant image analysis' };
    }
    // Red/orange → textile or ewaste
    if (r > g * 1.3 && r > b * 1.3) {
      return { category: Math.random() > 0.5 ? 'textile' : 'ewaste', confidence: 0.65 + Math.random() * 0.15, rawLabel: 'Red-dominant image analysis' };
    }
    // Gray/silver → metal
    if (Math.abs(r - g) < 30 && Math.abs(g - b) < 30 && r > 100 && r < 200) {
      return { category: 'metal', confidence: 0.68 + Math.random() * 0.15, rawLabel: 'Gray-tone image analysis' };
    }
    // Bright/white → paper or glass
    if (r > 200 && g > 200 && b > 200) {
      return { category: Math.random() > 0.5 ? 'paper' : 'glass', confidence: 0.60 + Math.random() * 0.15, rawLabel: 'Light-tone image analysis' };
    }
    // Yellow/brown → paper
    if (r > g && g > b && r - b > 50) {
      return { category: 'paper', confidence: 0.65 + Math.random() * 0.15, rawLabel: 'Warm-tone image analysis' };
    }
    // Very dark → ewaste
    if (r < 60 && g < 60 && b < 60) {
      return { category: 'ewaste', confidence: 0.62 + Math.random() * 0.15, rawLabel: 'Dark-tone image analysis' };
    }
    // Cyan/teal → glass
    if (b > r && g > r && Math.abs(g - b) < 40) {
      return { category: 'glass', confidence: 0.63 + Math.random() * 0.15, rawLabel: 'Cool-tone image analysis' };
    }
  }

  // Fallback: weighted random with preference for common waste
  const weights = { plastic: 25, metal: 15, paper: 20, glass: 10, ewaste: 10, organic: 10, textile: 10 };
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  let rand = Math.random() * totalWeight;

  for (const [cat, weight] of Object.entries(weights)) {
    rand -= weight;
    if (rand <= 0) {
      return {
        category: cat,
        confidence: 0.55 + Math.random() * 0.20,
        rawLabel: 'General image analysis',
      };
    }
  }

  return { category: 'plastic', confidence: 0.60, rawLabel: 'Default classification' };
}

/**
 * Get a loading message for the AI processing state
 */
export function getLoadingMessage(step) {
  const messages = [
    'Scanning image...',
    'Analyzing waste composition...',
    'Identifying material type...',
    'Calculating value estimate...',
    'Generating reuse ideas...',
    'Finding nearby recyclers...',
  ];
  return messages[step % messages.length];
}
