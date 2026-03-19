import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Import database and routes
import { initDatabases, closeDatabases } from './db.js';
import booksRouter from './routes/books.js';
import lessonsRouter from './routes/lessons.js';
import quizzesRouter from './routes/quizzes.js';
import videosRouter from './routes/videos.js';
import searchRouter from './routes/search.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize databases
initDatabases();

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false, // Disable for development
    crossOriginEmbedderPolicy: false
}));

// CORS configuration
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // Limit each IP to 1000 requests per windowMs
    message: {
        success: false,
        error: 'Too many requests, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static file serving for images
const contentPath = path.resolve(__dirname, '..', '..', process.env.CONTENT_IMAGES_PATH || 'sourceData');
app.use('/content', express.static(contentPath, {
    maxAge: '1d',
    etag: true
}));

// API Routes
app.use('/api/books', booksRouter);
app.use('/api/lessons', lessonsRouter);
app.use('/api/quizzes', quizzesRouter);
app.use('/api/videos', videosRouter);
app.use('/api/search', searchRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API info endpoint
app.get('/api', (req, res) => {
    res.json({
        success: true,
        name: 'SmartEducation API',
        version: '1.0.0',
        description: 'Egyptian Thanaweya Amma educational content platform',
        endpoints: {
            books: {
                list: 'GET /api/books',
                detail: 'GET /api/books/:id',
                grades: 'GET /api/books/meta/grades',
                subjects: 'GET /api/books/meta/subjects'
            },
            lessons: {
                detail: 'GET /api/lessons/:id',
                sections: 'GET /api/lessons/:id/sections',
                images: 'GET /api/lessons/:id/images'
            },
            quizzes: {
                list: 'GET /api/quizzes',
                detail: 'GET /api/quizzes/:id',
                byLesson: 'GET /api/quizzes/lesson/:lessonId'
            },
            videos: {
                list: 'GET /api/videos',
                detail: 'GET /api/videos/:id',
                recommended: 'GET /api/videos/recommended/:lessonId'
            },
            search: {
                search: 'GET /api/search?q=query',
                suggestions: 'GET /api/search/suggestions?q=query'
            }
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(err.status || 500).json({
        success: false,
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully...');
    closeDatabases();
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received, shutting down gracefully...');
    closeDatabases();
    process.exit(0);
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🎓 SmartEducation API Server                             ║
║                                                            ║
║   Server running at: http://localhost:${PORT}                ║
║   Environment: ${process.env.NODE_ENV || 'development'}                           ║
║                                                            ║
║   API Documentation: http://localhost:${PORT}/api            ║
║   Health Check: http://localhost:${PORT}/api/health          ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

export default app;
