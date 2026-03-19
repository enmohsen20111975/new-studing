import express from 'express';
import { getDatabases } from '../db.js';

const router = express.Router();
const { booksDb, quizzesDb, videosDb } = getDatabases();

/**
 * GET /api/search
 * Full-text search across lessons, quizzes, and videos
 * Query params: q, grade, subject, type
 */
router.get('/', (req, res) => {
    try {
        const { q, grade, subject, type } = req.query;

        if (!q || q.trim().length < 2) {
            return res.status(400).json({
                success: false,
                error: 'Search query must be at least 2 characters'
            });
        }

        const searchTerm = `%${q.trim()}%`;
        const results = {
            lessons: [],
            quizzes: [],
            videos: []
        };

        // Search lessons (with section content)
        if (!type || type === 'lessons') {
            let lessonQuery = `
        SELECT DISTINCT
          l.id,
          l.title,
          l.lesson_number,
          u.unit_number,
          u.title as unit_title,
          b.id as book_id,
          b.title as book_title,
          b.subject,
          b.grade,
          b.language
        FROM lessons l
        JOIN units u ON l.unit_id = u.id
        JOIN books b ON u.book_id = b.id
        LEFT JOIN sections s ON l.id = s.lesson_id
        WHERE (l.title LIKE ? OR s.content LIKE ?)
      `;
            const lessonParams = [searchTerm, searchTerm];

            if (grade) {
                lessonQuery += ` AND b.grade = ?`;
                lessonParams.push(grade);
            }

            if (subject) {
                lessonQuery += ` AND b.subject LIKE ?`;
                lessonParams.push(`%${subject}%`);
            }

            lessonQuery += ` ORDER BY b.grade, b.subject, l.lesson_number LIMIT 20`;

            results.lessons = booksDb.prepare(lessonQuery).all(...lessonParams);
        }

        // Search quizzes
        if (!type || type === 'quizzes') {
            let quizQuery = `
        SELECT 
          id,
          title,
          subject,
          grade,
          difficulty,
          quiz_type,
          created_at
        FROM quizzes
        WHERE (title LIKE ? OR description LIKE ?)
      `;
            const quizParams = [searchTerm, searchTerm];

            if (grade) {
                quizQuery += ` AND grade = ?`;
                quizParams.push(grade);
            }

            if (subject) {
                quizQuery += ` AND subject LIKE ?`;
                quizParams.push(`%${subject}%`);
            }

            quizQuery += ` ORDER BY created_at DESC LIMIT 20`;

            results.quizzes = quizzesDb.prepare(quizQuery).all(...quizParams);
        }

        // Search videos
        if (!type || type === 'videos') {
            let videoQuery = `
        SELECT 
          id,
          title,
          lesson_title,
          subject,
          grade,
          trainer_name,
          video_purpose,
          duration,
          youtube_id,
          created_at
        FROM videos
        WHERE (title LIKE ? OR lesson_title LIKE ? OR trainer_name LIKE ?)
      `;
            const videoParams = [searchTerm, searchTerm, searchTerm];

            if (grade) {
                videoQuery += ` AND grade = ?`;
                videoParams.push(grade);
            }

            if (subject) {
                videoQuery += ` AND subject LIKE ?`;
                videoParams.push(`%${subject}%`);
            }

            videoQuery += ` ORDER BY created_at DESC LIMIT 20`;

            results.videos = videosDb.prepare(videoQuery).all(...videoParams);
        }

        // Calculate total results
        const totalResults =
            results.lessons.length +
            results.quizzes.length +
            results.videos.length;

        res.json({
            success: true,
            query: q,
            total: totalResults,
            counts: {
                lessons: results.lessons.length,
                quizzes: results.quizzes.length,
                videos: results.videos.length
            },
            data: results
        });
    } catch (error) {
        console.error('Error performing search:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to perform search',
            message: error.message
        });
    }
});

/**
 * GET /api/search/suggestions
 * Get search suggestions based on partial query
 */
router.get('/suggestions', (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length < 2) {
            return res.json({
                success: true,
                suggestions: []
            });
        }

        const searchTerm = `%${q.trim()}%`;
        const suggestions = new Set();

        // Get lesson title suggestions
        const lessonTitles = booksDb.prepare(`
      SELECT DISTINCT title FROM lessons 
      WHERE title LIKE ? 
      LIMIT 5
    `).all(searchTerm);

        lessonTitles.forEach(l => suggestions.add(l.title));

        // Get subject suggestions
        const subjects = booksDb.prepare(`
      SELECT DISTINCT subject FROM books 
      WHERE subject LIKE ? 
      LIMIT 3
    `).all(searchTerm);

        subjects.forEach(s => suggestions.add(s.subject));

        res.json({
            success: true,
            suggestions: Array.from(suggestions).slice(0, 10)
        });
    } catch (error) {
        console.error('Error getting suggestions:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to get suggestions'
        });
    }
});

export default router;
