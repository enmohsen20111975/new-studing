import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve database paths relative to workspace root
const resolveDbPath = (relativePath) => {
    return path.resolve(__dirname, '..', '..', relativePath);
};

// Database connections (singleton pattern)
let booksDb = null;
let quizzesDb = null;
let videosDb = null;

/**
 * Initialize all database connections
 */
export const initDatabases = () => {
    try {
        const booksPath = resolveDbPath(process.env.DB_BOOKS_PATH || 'sourceData/Databases/books.db');
        const quizzesPath = resolveDbPath(process.env.DB_QUIZZES_PATH || 'sourceData/Databases/quizzes.db');
        const videosPath = resolveDbPath(process.env.DB_VIDEOS_PATH || 'sourceData/Databases/videos.db');

        console.log('📦 Initializing databases...');
        console.log(`   Books DB: ${booksPath}`);
        console.log(`   Quizzes DB: ${quizzesPath}`);
        console.log(`   Videos DB: ${videosPath}`);

        booksDb = new Database(booksPath, { readonly: true, fileMustExist: true });
        quizzesDb = new Database(quizzesPath, { readonly: true, fileMustExist: true });
        videosDb = new Database(videosPath, { readonly: true, fileMustExist: true });

        // Enable WAL mode for better read performance
        booksDb.pragma('journal_mode = WAL');
        quizzesDb.pragma('journal_mode = WAL');
        videosDb.pragma('journal_mode = WAL');

        console.log('✅ All databases connected successfully');

        return { booksDb, quizzesDb, videosDb };
    } catch (error) {
        console.error('❌ Database initialization failed:', error.message);
        throw error;
    }
};

/**
 * Get database connections (throws if not initialized)
 */
export const getDatabases = () => {
    if (!booksDb || !quizzesDb || !videosDb) {
        throw new Error('Databases not initialized. Call initDatabases() first.');
    }
    return { booksDb, quizzesDb, videosDb };
};

/**
 * Close all database connections
 */
export const closeDatabases = () => {
    if (booksDb) booksDb.close();
    if (quizzesDb) quizzesDb.close();
    if (videosDb) videosDb.close();
    console.log('📦 All database connections closed');
};

export default { initDatabases, getDatabases, closeDatabases };
