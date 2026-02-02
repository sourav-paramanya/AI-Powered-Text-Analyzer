# AI-Powered Text Analyzer

A Node.js backend API built with Express.js for analyzing text statistics with planned ML integration for sentiment analysis.

## Features

- ✅ Word count analysis
- ✅ Character count (excluding spaces)
- ✅ Average word length calculation
- ✅ ES6 module syntax
- ✅ Comprehensive error handling
- 🔄 Future: Sentiment Analysis using ML

## Installation

```bash
# Install dependencies
npm install
```

## Running the Application

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### GET /
Returns welcome message and available endpoints.

### POST /analyze
Analyzes the provided text and returns statistics.

**Request Body:**
```json
{
  "text": "Your text to analyze goes here"
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "wordCount": 5,
    "characterCount": 27,
    "averageWordLength": 5.40
  },
  "metadata": {
    "textLength": 31,
    "analyzedAt": "2026-02-02T10:30:00.000Z"
  }
}
```

## Testing the API

Using cURL:
```bash
curl -X POST http://localhost:3000/analyze ^
  -H "Content-Type: application/json" ^
  -d "{\"text\": \"Hello world! This is a test.\"}"
```

Using PowerShell:
```powershell
$body = @{ text = "Hello world! This is a test." } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3000/analyze -Method Post -Body $body -ContentType "application/json"
```

## Future ML Integration

The codebase includes placeholder comments for integrating:
- TensorFlow.js for sentiment analysis
- Python script integration (Flask/FastAPI)
- External ML APIs

## Tech Stack

- Node.js
- Express.js
- ES6 Modules

## Author

Junior ML Engineer
