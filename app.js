import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to AI-Powered Text Analyzer API',
    endpoints: {
      analyze: 'POST /analyze - Analyze text statistics'
    }
  });
});

// POST endpoint to analyze text
app.post('/analyze', (req, res) => {
  try {
    const { text } = req.body;

    // Error handling for empty or missing input
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'Please provide a non-empty text field in the request body'
      });
    }

    // Text analysis calculations
    const trimmedText = text.trim();
    
    // 1. Total word count
    const words = trimmedText.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    
    // 2. Character count (without spaces)
    const characterCount = text.replace(/\s/g, '').length;
    
    // 3. Average word length
    const totalCharactersInWords = words.reduce((sum, word) => sum + word.length, 0);
    const averageWordLength = wordCount > 0 
      ? (totalCharactersInWords / wordCount).toFixed(2) 
      : 0;

    // ============================================================
    // TODO: FUTURE ML INTEGRATION PLACEHOLDER
    // ============================================================
    // This is where you can integrate advanced ML models:
    // 
    // Option 1: TensorFlow.js (JavaScript-based)
    // - Import @tensorflow/tfjs or @tensorflow-models/universal-sentence-encoder
    // - Load pre-trained sentiment analysis model
    // - Run inference on the text
    // 
    // Option 2: Python Script Integration (Flask/FastAPI microservice)
    // - Use child_process.spawn() to call Python script
    // - Pass text as argument
    // - Receive sentiment scores from Python ML model
    // 
    // Option 3: External ML API
    // - Call external sentiment analysis API (e.g., Hugging Face, Google Cloud NLP)
    // - Use axios or fetch to make HTTP requests
    // 
    // Example placeholder for future implementation:
    // const sentimentScore = await analyzeSentiment(text);
    // 
    // ============================================================

    // Response with analysis results
    res.json({
      success: true,
      analysis: {
        wordCount,
        characterCount,
        averageWordLength: parseFloat(averageWordLength),
        // sentiment: sentimentScore, // Uncomment when ML integration is added
      },
      metadata: {
        textLength: text.length,
        analyzedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error analyzing text:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'An error occurred while analyzing the text'
    });
  }
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 AI-Powered Text Analyzer API is running on port ${PORT}`);
  console.log(`📝 Test the API: POST http://localhost:${PORT}/analyze`);
});

export default app;
