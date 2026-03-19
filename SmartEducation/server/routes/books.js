import express from 'express';
import { getDatabases } from '../db.js';

const router = express.Router();
const { booksDb } = getDatabases();

/**
 * GET /api/books
 * Get all books with optional filtering
 * Query params: grade, subject, language
 */
router.get('/', (req, res) => {
    try {
        const { grade, subject, language } = req.query;

        let query = `
      SELECT DISTINCT 
        b.id, 
        b.title, 
        b.subject, 
        b.grade, 
        b.language,
        b.cover_image,
        b.description,
        b.created_at
      FROM books b
      WHERE 1=1
    `;

        const params = [];

        if (grade) {
            query += ` AND b.grade = ?`;
            params.push(grade);
        }

        if (subject) {
            query += ` AND b.subject LIKE ?`;
            params.push(`%${subject}%`);
        }

        if (language) {
            query += ` AND b.language = ?`;
            params.push(language);
        }

        query += ` ORDER BY b.grade, b.subject, b.title`;

        const books = booksDb.prepare(query).all(...params);

        res.json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (error) {
        console.error('Error fetching books:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch books',
            message: error.message
        });
    }
});

/**
 * GET /api/books/:id
 * Get a single book with all units and lessons
 */
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        // Get book details
        const book = booksDb.prepare(`
      SELECT * FROM books WHERE id = ?
    `).get(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found'
            });
        }

        // Get units for this book
        const units = booksDb.prepare(`
      SELECT * FROM units 
      WHERE book_id = ? 
      ORDER BY unit_number
    `).all(id);

        // Get lessons for each unit
        const unitsWithLessons = units.map(unit => {
            const lessons = booksDb.prepare(`
        SELECT * FROM lessons 
        WHERE unit_id = ? 
        ORDER BY lesson_number
      `).all(unit.id);

            return {
                ...unit,
                lessons
            };
        });

        res.json({
            success: true,
            data: {
                ...book,
                units: unitsWithLessons
            }
        });
    } catch (error) {
        console.error('Error fetching book:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch book',
            message: error.message
        });
    }
});

/**
 * GET /api/books/grades/list
 * Get list of available grades
 */
router.get('/meta/grades', (req, res) => {
    try {
        const grades = booksDb.prepare(`
      SELECT DISTINCT grade FROM books ORDER BY grade
    `).all();

        res.json({
            success: true,
            data: grades.map(g => g.grade)
        });
    } catch (error) {
        console.error('Error fetching grades:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch grades'
        });
    }
});

/**
 * GET /api/books/subjects/list
 * Get list of available subjects
 */
router.get('/meta/subjects', (req, res) => {
    try {
        const { grade } = req.query;

        let query = `SELECT DISTINCT subject FROM books`;
        const params = [];

        if (grade) {
            query += ` WHERE grade = ?`;
            params.push(grade);
        }

        query += ` ORDER BY subject`;

        const subjects = booksDb.prepare(query).all(...params);

        res.json({
            success: true,
            data: subjects.map(s => s.subject)
        });
    } catch (error) {
        console.error('Error fetching subjects:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch subjects'
        });
    }
});

export default router;
