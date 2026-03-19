import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Arabic translations
const arTranslations = {
    // Navigation
    nav: {
        home: 'الرئيسية',
        search: 'بحث',
        books: 'الكتب',
        quizzes: 'الاختبارات',
        videos: 'الفيديوهات',
        about: 'عن المنصة'
    },
    // Common
    common: {
        loading: 'جاري التحميل...',
        error: 'حدث خطأ',
        retry: 'إعادة المحاولة',
        noResults: 'لا توجد نتائج',
        showMore: 'عرض المزيد',
        showLess: 'عرض أقل',
        all: 'الكل',
        filter: 'تصفية',
        search: 'بحث',
        language: 'اللغة'
    },
    // Grades
    grades: {
        title: 'الصف الدراسي',
        grade10: 'الصف الأول الثانوي',
        grade11: 'الصف الثاني الثانوي',
        grade12: 'الصف الثالث الثانوي'
    },
    // Subjects
    subjects: {
        title: 'المواد الدراسية',
        mathematics: 'الرياضيات',
        physics: 'الفيزياء',
        chemistry: 'الكيمياء',
        biology: 'الأحياء',
        integratedScience: 'العلوم المتكاملة',
        geology: 'الجيولوجيا'
    },
    // Books
    books: {
        title: 'الكتب الدراسية',
        units: 'الوحدات',
        lessons: 'الدروس',
        sections: 'الأقسام',
        noBooks: 'لا توجد كتب متاحة',
        selectBook: 'اختر كتاباً للبدء'
    },
    // Lessons
    lessons: {
        title: 'الدروس',
        noSections: 'لا توجد أقسام لهذا الدرس',
        relatedQuizzes: 'اختبارات ذات صلة',
        recommendedVideos: 'فيديوهات مقترحة'
    },
    // Quizzes
    quizzes: {
        title: 'الاختبارات',
        questions: 'أسئلة',
        difficulty: 'الصعوبة',
        easy: 'سهل',
        medium: 'متوسط',
        hard: 'صعب',
        startQuiz: 'بدء الاختبار',
        noQuizzes: 'لا توجد اختبارات متاحة'
    },
    // Videos
    videos: {
        title: 'الفيديوهات',
        duration: 'المدة',
        trainer: 'المدرس',
        watch: 'مشاهدة',
        noVideos: 'لا توجد فيديوهات متاحة',
        purposes: {
            lesson_explanation: 'شرح الدرس',
            problem_solving: 'حل المسائل',
            exam_review: 'مراجعة امتحان',
            general: 'عام'
        }
    },
    // Search
    search: {
        placeholder: 'ابحث عن درس، اختبار، أو فيديو...',
        results: 'نتائج البحث',
        noResults: 'لم يتم العثور على نتائج',
        searchIn: 'البحث في',
        lessonsTab: 'الدروس',
        quizzesTab: 'الاختبارات',
        videosTab: 'الفيديوهات'
    },
    // Footer
    footer: {
        rights: 'جميع الحقوق محفوظة',
        developedBy: 'تطوير'
    }
};

// English translations
const enTranslations = {
    // Navigation
    nav: {
        home: 'Home',
        search: 'Search',
        books: 'Books',
        quizzes: 'Quizzes',
        videos: 'Videos',
        about: 'About'
    },
    // Common
    common: {
        loading: 'Loading...',
        error: 'An error occurred',
        retry: 'Retry',
        noResults: 'No results found',
        showMore: 'Show More',
        showLess: 'Show Less',
        all: 'All',
        filter: 'Filter',
        search: 'Search',
        language: 'Language'
    },
    // Grades
    grades: {
        title: 'Grade',
        grade10: 'Grade 10',
        grade11: 'Grade 11',
        grade12: 'Grade 12'
    },
    // Subjects
    subjects: {
        title: 'Subjects',
        mathematics: 'Mathematics',
        physics: 'Physics',
        chemistry: 'Chemistry',
        biology: 'Biology',
        integratedScience: 'Integrated Science',
        geology: 'Geology'
    },
    // Books
    books: {
        title: 'Books',
        units: 'Units',
        lessons: 'Lessons',
        sections: 'Sections',
        noBooks: 'No books available',
        selectBook: 'Select a book to get started'
    },
    // Lessons
    lessons: {
        title: 'Lessons',
        noSections: 'No sections for this lesson',
        relatedQuizzes: 'Related Quizzes',
        recommendedVideos: 'Recommended Videos'
    },
    // Quizzes
    quizzes: {
        title: 'Quizzes',
        questions: 'Questions',
        difficulty: 'Difficulty',
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        startQuiz: 'Start Quiz',
        noQuizzes: 'No quizzes available'
    },
    // Videos
    videos: {
        title: 'Videos',
        duration: 'Duration',
        trainer: 'Trainer',
        watch: 'Watch',
        noVideos: 'No videos available',
        purposes: {
            lesson_explanation: 'Lesson Explanation',
            problem_solving: 'Problem Solving',
            exam_review: 'Exam Review',
            general: 'General'
        }
    },
    // Search
    search: {
        placeholder: 'Search for lessons, quizzes, or videos...',
        results: 'Search Results',
        noResults: 'No results found',
        searchIn: 'Search in',
        lessonsTab: 'Lessons',
        quizzesTab: 'Quizzes',
        videosTab: 'Videos'
    },
    // Footer
    footer: {
        rights: 'All rights reserved',
        developedBy: 'Developed by'
    }
};

// French translations
const frTranslations = {
    // Navigation
    nav: {
        home: 'Accueil',
        search: 'Recherche',
        books: 'Livres',
        quizzes: 'Quiz',
        videos: 'Vidéos',
        about: 'À propos'
    },
    // Common
    common: {
        loading: 'Chargement...',
        error: 'Une erreur est survenue',
        retry: 'Réessayer',
        noResults: 'Aucun résultat trouvé',
        showMore: 'Voir plus',
        showLess: 'Voir moins',
        all: 'Tout',
        filter: 'Filtrer',
        search: 'Recherche',
        language: 'Langue'
    },
    // Grades
    grades: {
        title: 'Niveau',
        grade10: '1ère année',
        grade11: '2ème année',
        grade12: '3ème année'
    },
    // Subjects
    subjects: {
        title: 'Matières',
        mathematics: 'Mathématiques',
        physics: 'Physique',
        chemistry: 'Chimie',
        biology: 'Biologie',
        integratedScience: 'Sciences Intégrées',
        geology: 'Géologie'
    },
    // Books
    books: {
        title: 'Livres',
        units: 'Unités',
        lessons: 'Leçons',
        sections: 'Sections',
        noBooks: 'Aucun livre disponible',
        selectBook: 'Sélectionnez un livre pour commencer'
    },
    // Lessons
    lessons: {
        title: 'Leçons',
        noSections: 'Aucune section pour cette leçon',
        relatedQuizzes: 'Quiz connexes',
        recommendedVideos: 'Vidéos recommandées'
    },
    // Quizzes
    quizzes: {
        title: 'Quiz',
        questions: 'Questions',
        difficulty: 'Difficulté',
        easy: 'Facile',
        medium: 'Moyen',
        hard: 'Difficile',
        startQuiz: 'Commencer le quiz',
        noQuizzes: 'Aucun quiz disponible'
    },
    // Videos
    videos: {
        title: 'Vidéos',
        duration: 'Durée',
        trainer: 'Formateur',
        watch: 'Regarder',
        noVideos: 'Aucune vidéo disponible',
        purposes: {
            lesson_explanation: 'Explication de leçon',
            problem_solving: 'Résolution de problèmes',
            exam_review: 'Révision d\'examen',
            general: 'Général'
        }
    },
    // Search
    search: {
        placeholder: 'Rechercher des leçons, quiz ou vidéos...',
        results: 'Résultats de recherche',
        noResults: 'Aucun résultat trouvé',
        searchIn: 'Rechercher dans',
        lessonsTab: 'Leçons',
        quizzesTab: 'Quiz',
        videosTab: 'Vidéos'
    },
    // Footer
    footer: {
        rights: 'Tous droits réservés',
        developedBy: 'Développé par'
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            ar: { translation: arTranslations },
            en: { translation: enTranslations },
            fr: { translation: frTranslations }
        },
        fallbackLng: 'ar',
        debug: false,
        interpolation: {
            escapeValue: false
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    });

export default i18n;

// Helper function to get direction based on language
export const getDirection = (language) => {
    return language === 'ar' ? 'rtl' : 'ltr';
};

// Helper function to get font class based on language
export const getFontClass = (language) => {
    return language === 'ar' ? 'font-arabic' : 'font-sans';
};
