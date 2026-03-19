import { getDatabases } from '../db.js';

const { booksDb, quizzesDb, videosDb } = getDatabases();

/**
 * Get related quizzes for a lesson with ranking
 * Ranking: lesson_id match → unit match → keyword match
 */
export function getRelatedQuizzes(lesson) {
    const quizzes = [];
    const seenIds = new Set();

    // Priority 1: Direct lesson_id match
    const directMatch = quizzesDb.prepare(`
    SELECT * FROM quizzes WHERE lesson_id = ?
  `).all(lesson.id);

    directMatch.forEach(quiz => {
        if (!seenIds.has(quiz.id)) {
            seenIds.add(quiz.id);
            quizzes.push({ ...quiz, match_score: 100, match_type: 'direct' });
        }
    });

    // Priority 2: Unit match (subject + grade + unit_number)
    const unitMatch = quizzesDb.prepare(`
    SELECT * FROM quizzes 
    WHERE subject = ? AND grade = ? AND unit_number = ? AND id NOT IN (${Array.from(seenIds).join(',') || '0'})
  `).all(lesson.subject, lesson.grade, lesson.unit_number);

    unitMatch.forEach(quiz => {
        if (!seenIds.has(quiz.id)) {
            seenIds.add(quiz.id);
            quizzes.push({ ...quiz, match_score: 75, match_type: 'unit' });
        }
    });

    // Priority 3: Keyword match in title
    const keywords = extractKeywords(lesson.title);
    if (keywords.length > 0) {
        const keywordConditions = keywords.map(() => `title LIKE ?`).join(' OR ');
        const keywordParams = keywords.map(k => `%${k}%`);

        const keywordMatch = quizzesDb.prepare(`
      SELECT * FROM quizzes 
      WHERE (${keywordConditions}) 
        AND subject = ? 
        AND grade = ?
        AND id NOT IN (${Array.from(seenIds).join(',') || '0'})
      LIMIT 5
    `).all(...keywordParams, lesson.subject, lesson.grade);

        keywordMatch.forEach(quiz => {
            if (!seenIds.has(quiz.id)) {
                seenIds.add(quiz.id);
                quizzes.push({ ...quiz, match_score: 50, match_type: 'keyword' });
            }
        });
    }

    // Sort by match score
    return quizzes.sort((a, b) => b.match_score - a.match_score);
}

/**
 * Get recommended videos for a lesson
 * Priority: lesson_explanation > problem_solving > exam_review
 */
export function getRecommendedVideos(lesson) {
    const videos = [];
    const seenIds = new Set();

    // Priority 1: Exact title match with purpose priority
    const exactMatch = videosDb.prepare(`
    SELECT * FROM videos 
    WHERE lesson_title = ? AND subject = ? AND grade = ?
    ORDER BY 
      CASE video_purpose
        WHEN 'lesson_explanation' THEN 1
        WHEN 'problem_solving' THEN 2
        WHEN 'exam_review' THEN 3
        ELSE 4
      END
  `).all(lesson.title, lesson.subject, lesson.grade);

    exactMatch.forEach(video => {
        if (!seenIds.has(video.id)) {
            seenIds.add(video.id);
            videos.push({
                ...video,
                match_score: 100,
                match_type: 'exact',
                priority: getPriorityScore(video.video_purpose)
            });
        }
    });

    // Priority 2: LIKE title match
    const likeMatch = videosDb.prepare(`
    SELECT * FROM videos 
    WHERE lesson_title LIKE ? AND subject = ? AND grade = ?
      AND id NOT IN (${Array.from(seenIds).join(',') || '0'})
    ORDER BY 
      CASE video_purpose
        WHEN 'lesson_explanation' THEN 1
        WHEN 'problem_solving' THEN 2
        WHEN 'exam_review' THEN 3
        ELSE 4
      END
  `).all(`%${lesson.title}%`, lesson.subject, lesson.grade);

    likeMatch.forEach(video => {
        if (!seenIds.has(video.id)) {
            seenIds.add(video.id);
            videos.push({
                ...video,
                match_score: 75,
                match_type: 'partial',
                priority: getPriorityScore(video.video_purpose)
            });
        }
    });

    // Priority 3: Subject and grade match (fallback)
    if (videos.length < 5) {
        const fallbackMatch = videosDb.prepare(`
      SELECT * FROM videos 
      WHERE subject = ? AND grade = ?
        AND id NOT IN (${Array.from(seenIds).join(',') || '0'})
      ORDER BY 
        CASE video_purpose
          WHEN 'lesson_explanation' THEN 1
          WHEN 'problem_solving' THEN 2
          WHEN 'exam_review' THEN 3
          ELSE 4
        END,
        created_at DESC
      LIMIT ?
    `).all(lesson.subject, lesson.grade, 10 - videos.length);

        fallbackMatch.forEach(video => {
            if (!seenIds.has(video.id)) {
                seenIds.add(video.id);
                videos.push({
                    ...video,
                    match_score: 50,
                    match_type: 'fallback',
                    priority: getPriorityScore(video.video_purpose)
                });
            }
        });
    }

    // Sort by match score then priority
    return videos.sort((a, b) => {
        if (b.match_score !== a.match_score) return b.match_score - a.match_score;
        return a.priority - b.priority;
    });
}

/**
 * Get combined recommendations for a lesson
 */
export function getLessonRecommendations(lessonId) {
    try {
        // Get lesson details
        const lesson = booksDb.prepare(`
      SELECT 
        l.id,
        l.title,
        u.unit_number,
        b.subject,
        b.grade
      FROM lessons l
      JOIN units u ON l.unit_id = u.id
      JOIN books b ON u.book_id = b.id
      WHERE l.id = ?
    `).get(lessonId);

        if (!lesson) {
            return { quizzes: [], videos: [] };
        }

        return {
            quizzes: getRelatedQuizzes(lesson),
            videos: getRecommendedVideos(lesson)
        };
    } catch (error) {
        console.error('Error getting recommendations:', error);
        return { quizzes: [], videos: [] };
    }
}

// Helper functions
function extractKeywords(title) {
    if (!title) return [];

    // Remove common Arabic stop words
    const stopWords = ['في', 'من', 'إلى', 'على', 'عن', 'مع', 'هذا', 'ذلك', 'التي', 'الذي', 'و', 'أو'];

    return title
        .split(/\s+/)
        .filter(word => word.length > 2 && !stopWords.includes(word))
        .slice(0, 5);
}

function getPriorityScore(purpose) {
    const priorities = {
        'lesson_explanation': 1,
        'problem_solving': 2,
        'exam_review': 3,
        'general': 4
    };
    return priorities[purpose] || 4;
}

export default {
    getRelatedQuizzes,
    getRecommendedVideos,
    getLessonRecommendations
};
