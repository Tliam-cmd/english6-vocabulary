// server.js - CET-6 English Vocabulary Server (Streamlined Stable Edition)
console.log('🔧 Starting server...');

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000; // Default port is 3000

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON request bodies

// ========== Core Data ==========
const vocabulary = [
    { id: 1, word: "abandon", phonetic: "/əˈbændən/", meaning: "to give up completely; to desert", difficulty: "easy" },
    { id: 2, word: "accommodate", phonetic: "/əˈkɒmədeɪt/", meaning: "to provide lodging or sufficient space for", difficulty: "medium" },
    { id: 3, word: "benevolent", phonetic: "/bəˈnevələnt/", meaning: "well-meaning and kindly; charitable", difficulty: "hard" },
    { id: 4, word: "conscientious", phonetic: "/ˌkɒnʃiˈenʃəs/", meaning: "thorough, careful, and diligent", difficulty: "medium" },
    { id: 5, word: "dilemma", phonetic: "/dɪˈlemə/", meaning: "a difficult situation requiring a choice between alternatives", difficulty: "easy" }
];

// ========== API Endpoints ==========
// Health check endpoint
app.get('/api/hello', (req, res) => {
    res.json({ message: '🎉 Backend server connected successfully!', timestamp: new Date() });
});

// Get all vocabulary words
app.get('/api/words', (req, res) => {
    res.json({ success: true, data: vocabulary, count: vocabulary.length });
});

// Get a word by ID
app.get('/api/words/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const word = vocabulary.find(w => w.id === id);
    if (word) {
        res.json({ success: true, data: word });
    } else {
        res.status(404).json({ success: false, message: 'Word not found' });
    }
});

// Submit an answer
app.post('/api/submit', (req, res) => {
    const { wordId, userAnswer } = req.body;
    const word = vocabulary.find(w => w.id === wordId);

    if (!word) {
        return res.json({ success: false, message: 'Word does not exist' });
    }

    // Simple check: whether user input matches the word (can be extended later)
    const isCorrect = userAnswer && userAnswer.toLowerCase() === word.word.toLowerCase();

    res.json({
        success: true,
        correct: isCorrect,
        correctWord: word.word,
        correctMeaning: word.meaning
    });
});

// ========== Static File Serving (for deployment) ==========
// Serve frontend static assets
app.use(express.static('../frontend'));

// ========== Start Server ==========
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ ========================================`);
    console.log(`✅ Server started successfully!`);
    console.log(`✅ Local URL: http://localhost:${PORT}`);
    console.log(`✅ Health API: http://localhost:${PORT}/api/hello`);
    console.log(`✅ Words API: http://localhost:${PORT}/api/words`);
    console.log(`✅ ========================================\n`);
});

// Global error handler
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught exception:', err);
});
