import express from 'express';
import { getDatabases } from '../db.js';

const router = express.Router();
const { quizzesDb, booksDb } = getDatabases();

/**
 * GET /api/quizzes/:lessonId
 * Get quizzes for a specific lesson
 * Match by lesson_id, fallback by subject+grade+unit_number
 */
router.get('/lesson/:lessonId', (req, res) => {
    try {
        const { lessonId } = req.params;

        // First, get lesson details to use for fallback matching
        const lesson = booksDb.prepare(`
      SELECT 
        l.id,
        l.title,
        l.lesson_number,
        u.unit_number,
        b.subject,
        b.grade
      FROM lessons l
      JOIN units u ON l.unit_id = u.id
      JOIN books b ON u.book_id = b.id
      WHERE l.id = ?
    `).get(lessonId);

        if (!lesson) {
            return res.status(404).json({
                success: false,
                error: 'Lesson not found'
            });
        }

        // Try to find quizzes by direct lesson_id match
        let quizzes = quizzesDb.prepare(`
      SELECT * FROM quizzes 
      WHERE lesson_id = ?
      ORDER BY created_at DESC
    `).all(lessonId);

        // Fallback: match by subject, grade, and unit_number
        if (quizzes.length === 0) {
            quizzes = quizzesDb.prepare(`
        SELECT * FROM quizzes 
        WHERE subject = ? AND grade = ? AND unit_number = ?
        ORDER BY created_at DESC
      `).all(lesson.subject, lesson.grade, lesson.unit_number);
        }

        // Second fallback: match by subject and grade only
        if (quizzes.length === 0) {
            quizzes = quizzesDb.prepare(`
        SELECT * FROM quizzes 
        WHERE subject = ? AND grade = ?
        ORDER BY created_at DESC
        LIMIT 10
      `).all(lesson.subject, lesson.grade);
        }

        // Get questions for each quiz
        const quizzesWithQuestions = quizzes.map(quiz => {
            const questions = quizzesDb.prepare(`
        SELECT * FROM quiz_questions 
        WHERE quiz_id = ? 
        ORDER BY question_order
      `).all(quiz.id);

            return {
                ...quiz,
                question_count: questions.length,
                questions: questions
            };
        });

        res.json({
            success: true,
            count: quizzesWithQuestions.length,
            match_type: quizzes.length > 0 ? 'direct' : 'fallback',
            data: quizzesWithQuestions
        });
    } catch (error) {
        console.error('Error fetching quizzes:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch quizzes',
            message: error.message
        });
    }
});

/**
 * GET /api/quizzes/:id
 * Get a single quiz with all questions
 */
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        const quiz = quizzesDb.prepare(`
      SELECT * FROM quizzes WHERE id = ?
    `).get(id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: 'Quiz not found'
            });
        }

        const questions = quizzesDb.prepare(`
      SELECT * FROM quiz_questions 
      WHERE quiz_id = ? 
      ORDER BY question_order
    `).all(id);

        res.json({
            success: true,
            data: {
                ...quiz,
                questions
            }
        });
    } catch (error) {
        console.error('Error fetching quiz:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch quiz',
            message: error.message
        });
    }
});

/**
 * GET /api/quizzes
 * Get all quizzes with optional filtering
 */
router.get('/', (req, res) => {
    try {
        const { grade, subject, difficulty, quiz_type } = req.query;

        let query = `SELECT * FROM quizzes WHERE 1=1`;
        const params = [];

        if (grade) {
            query += ` AND grade = ?`;
            params.push(grade);
        }

        if (subject) {
            query += ` AND subject LIKE ?`;
            params.push(`%${subject}%`);
        }

        if (difficulty) {
            query += ` AND difficulty = ?`;
            params.push(difficulty);
        }

        if (quiz_type) {
            query += ` AND quiz_type = ?`;
            params.push(quiz_type);
        }

        query += ` ORDER BY created_at DESC LIMIT 50`;

        const quizzes = quizzesDb.prepare(query).all(...params);

        res.json({
            success: true,
            count: quizzes.length,
            data: quizzes
        });
    } catch (error) {
        console.error('Error fetching quizzes:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch quizzes',
            message: error.message
        });
    }
});

export default router;
