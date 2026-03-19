import express from 'express';
import { getDatabases } from '../db.js';

const router = express.Router();
const { videosDb, booksDb } = getDatabases();

/**
 * GET /api/videos/recommended/:lessonId
 * Get recommended videos for a specific lesson
 * Match by lesson_title LIKE, subject, grade
 * Priority: lesson_explanation > problem_solving > exam_review
 */
router.get('/recommended/:lessonId', (req, res) => {
    try {
        const { lessonId } = req.params;
        const { limit = 10 } = req.query;

        // Get lesson details for matching
        const lesson = booksDb.prepare(`
      SELECT 
        l.id,
        l.title as lesson_title,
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

        // Try to find videos by title match and subject/grade
        let videos = [];

        // Priority 1: Exact title match
        videos = videosDb.prepare(`
      SELECT * FROM videos 
      WHERE lesson_title = ? 
        AND subject = ? 
        AND grade = ?
      ORDER BY 
        CASE video_purpose
          WHEN 'lesson_explanation' THEN 1
          WHEN 'problem_solving' THEN 2
          WHEN 'exam_review' THEN 3
          ELSE 4
        END
      LIMIT ?
    `).all(lesson.lesson_title, lesson.subject, lesson.grade, limit);

        // Priority 2: LIKE title match
        if (videos.length === 0) {
            videos = videosDb.prepare(`
        SELECT * FROM videos 
        WHERE lesson_title LIKE ? 
          AND subject = ? 
          AND grade = ?
        ORDER BY 
          CASE video_purpose
            WHEN 'lesson_explanation' THEN 1
            WHEN 'problem_solving' THEN 2
            WHEN 'exam_review' THEN 3
            ELSE 4
          END
        LIMIT ?
      `).all(`%${lesson.lesson_title}%`, lesson.subject, lesson.grade, limit);
        }

        // Priority 3: Subject and grade match only
        if (videos.length === 0) {
            videos = videosDb.prepare(`
        SELECT * FROM videos 
        WHERE subject = ? AND grade = ?
        ORDER BY 
          CASE video_purpose
            WHEN 'lesson_explanation' THEN 1
            WHEN 'problem_solving' THEN 2
            WHEN 'exam_review' THEN 3
            ELSE 4
          END,
          created_at DESC
        LIMIT ?
      `).all(lesson.subject, lesson.grade, limit);
        }

        // Add purpose badge and formatted duration
        const formattedVideos = videos.map(video => ({
            ...video,
            purpose_badge: getPurposeBadge(video.video_purpose),
            formatted_duration: formatDuration(video.duration)
        }));

        res.json({
            success: true,
            count: formattedVideos.length,
            match_type: videos.length > 0 ? 'matched' : 'fallback',
            lesson_info: {
                id: lesson.id,
                title: lesson.lesson_title,
                subject: lesson.subject,
                grade: lesson.grade
            },
            data: formattedVideos
        });
    } catch (error) {
        console.error('Error fetching recommended videos:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch recommended videos',
            message: error.message
        });
    }
});

/**
 * GET /api/videos/:id
 * Get a single video by ID
 */
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        const video = videosDb.prepare(`
      SELECT * FROM videos WHERE id = ?
    `).get(id);

        if (!video) {
            return res.status(404).json({
                success: false,
                error: 'Video not found'
            });
        }

        res.json({
            success: true,
            data: {
                ...video,
                purpose_badge: getPurposeBadge(video.video_purpose),
                formatted_duration: formatDuration(video.duration)
            }
        });
    } catch (error) {
        console.error('Error fetching video:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch video',
            message: error.message
        });
    }
});

/**
 * GET /api/videos
 * Get all videos with optional filtering
 */
router.get('/', (req, res) => {
    try {
        const { grade, subject, purpose, trainer } = req.query;

        let query = `SELECT * FROM videos WHERE 1=1`;
        const params = [];

        if (grade) {
            query += ` AND grade = ?`;
            params.push(grade);
        }

        if (subject) {
            query += ` AND subject LIKE ?`;
            params.push(`%${subject}%`);
        }

        if (purpose) {
            query += ` AND video_purpose = ?`;
            params.push(purpose);
        }

        if (trainer) {
            query += ` AND trainer_name LIKE ?`;
            params.push(`%${trainer}%`);
        }

        query += ` ORDER BY created_at DESC LIMIT 50`;

        const videos = videosDb.prepare(query).all(...params);

        const formattedVideos = videos.map(video => ({
            ...video,
            purpose_badge: getPurposeBadge(video.video_purpose),
            formatted_duration: formatDuration(video.duration)
        }));

        res.json({
            success: true,
            count: formattedVideos.length,
            data: formattedVideos
        });
    } catch (error) {
        console.error('Error fetching videos:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch videos',
            message: error.message
        });
    }
});

// Helper functions
function getPurposeBadge(purpose) {
    const badges = {
        'lesson_explanation': { label: 'شرح الدرس', color: 'blue', icon: '📚' },
        'problem_solving': { label: 'حل المسائل', color: 'green', icon: '✏️' },
        'exam_review': { label: 'مراجعة امتحان', color: 'red', icon: '📝' },
        'general': { label: 'عام', color: 'gray', icon: '📖' }
    };
    return badges[purpose] || badges['general'];
}

function formatDuration(seconds) {
    if (!seconds) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default router;
