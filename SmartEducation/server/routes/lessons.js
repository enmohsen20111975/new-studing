import express from 'express';
import { getDatabases } from '../db.js';

const router = express.Router();
const { booksDb } = getDatabases();

/**
 * GET /api/lessons/:id
 * Get a single lesson with all sections and images
 */
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        // Get lesson details with unit and book info
        const lesson = booksDb.prepare(`
      SELECT 
        l.*,
        u.title as unit_title,
        u.unit_number,
        b.title as book_title,
        b.subject as book_subject,
        b.grade as book_grade,
        b.language as book_language
      FROM lessons l
      JOIN units u ON l.unit_id = u.id
      JOIN books b ON u.book_id = b.id
      WHERE l.id = ?
    `).get(id);

        if (!lesson) {
            return res.status(404).json({
                success: false,
                error: 'Lesson not found'
            });
        }

        // Get sections for this lesson
        const sections = booksDb.prepare(`
      SELECT * FROM sections 
      WHERE lesson_id = ? 
      ORDER BY section_order
    `).all(id);

        // Get images for this lesson
        const images = booksDb.prepare(`
      SELECT * FROM lesson_images 
      WHERE lesson_id = ? 
      ORDER BY image_order
    `).all(id);

        // Map images to their respective sections
        const sectionsWithImages = sections.map(section => {
            const sectionImages = images.filter(
                img => img.section_id === section.id || img.section_order === section.section_order
            );
            return {
                ...section,
                images: sectionImages
            };
        });

        res.json({
            success: true,
            data: {
                ...lesson,
                sections: sectionsWithImages
            }
        });
    } catch (error) {
        console.error('Error fetching lesson:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch lesson',
            message: error.message
        });
    }
});

/**
 * GET /api/lessons/:id/sections
 * Get sections for a specific lesson
 */
router.get('/:id/sections', (req, res) => {
    try {
        const { id } = req.params;

        const sections = booksDb.prepare(`
      SELECT * FROM sections 
      WHERE lesson_id = ? 
      ORDER BY section_order
    `).all(id);

        res.json({
            success: true,
            count: sections.length,
            data: sections
        });
    } catch (error) {
        console.error('Error fetching lesson sections:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch lesson sections',
            message: error.message
        });
    }
});

/**
 * GET /api/lessons/:id/images
 * Get images for a specific lesson
 */
router.get('/:id/images', (req, res) => {
    try {
        const { id } = req.params;

        const images = booksDb.prepare(`
      SELECT * FROM lesson_images 
      WHERE lesson_id = ? 
      ORDER BY image_order
    `).all(id);

        res.json({
            success: true,
            count: images.length,
            data: images
        });
    } catch (error) {
        console.error('Error fetching lesson images:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch lesson images',
            message: error.message
        });
    }
});

export default router;
