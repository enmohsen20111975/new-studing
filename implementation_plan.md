# SmartEducation.sbs — Implementation Plan (Node.js)

Presentation & management layer for Egyptian Thanaweya Amma educational content. **Reads only from existing SQLite databases — no extraction, no Python.**

**Workspace root:** `d:\My WebStie Applications\new studing\`  
**Existing data:** `d:\My WebStie Applications\new studing\sourceData\Databases\` → [books.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/books.db), [quizzes.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/quizzes.db), [videos.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/videos.db)  
**Image sources:** `D:\My WebStie Applications\PDF extractor\content\images\` (served as static assets)

> [!IMPORTANT]
> **100% Dynamic Data** — Zero mock/fixed data anywhere in the codebase. Every piece of content (books, lessons, sections, quizzes, videos) is read live from SQLite. Any change to the source DBs or images folder is immediately reflected in the website.

---

## Proposed Changes

### Project Structure

#### [NEW] `SmartEducation/` at `d:\My WebStie Applications\new studing\SmartEducation\`

```
SmartEducation/
├── server/
│   ├── index.js               # Express entry point
│   ├── db.js                  # better-sqlite3 connections (all DBs)
│   ├── routes/
│   │   ├── books.js           # /api/books, /api/books/:id
│   │   ├── lessons.js         # /api/lessons/:id (full joined data)
│   │   ├── quizzes.js         # /api/quizzes/:lessonId
│   │   ├── videos.js          # /api/videos/recommended/:lessonId
│   │   └── search.js          # /api/search?q=&grade=&subject=
│   └── services/
│       └── recommendations.js # Smart quiz+video matching logic
├── client/                    # React 18 + Vite
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── i18n.js            # i18next setup (ar/en/fr)
│   │   ├── pages/
│   │   │   ├── HomePage.jsx   # Book grid by grade/subject
│   │   │   ├── BookPage.jsx   # Unit/lesson tree accordion
│   │   │   ├── LessonPage.jsx # Sections + images + recommendations
│   │   │   └── SearchPage.jsx # Full-text search results
│   │   ├── components/        # BookCard, LessonSection, VideoCard, QuizCard, Navbar, RTLWrapper
│   │   └── store/             # Zustand state (filters, language)
│   ├── index.html
│   └── vite.config.js
├── data/ → (copy or symlink of sourceData/Databases/)
├── content/ → (copy or symlink of sourceData/ for images)
├── .env
├── package.json               # Root monorepo scripts
└── README.md
```

---

### Backend — Node.js + Express

#### [NEW] `server/db.js`
- Opens [books.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/books.db), [quizzes.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/quizzes.db), [videos.db](file:///d:/My%20WebStie%20Applications/new%20studing/sourceData/Databases/videos.db) (+ `structured_courses.db` if exists) using `better-sqlite3`
- Exported as singleton connections
- DB paths from `.env`

#### [NEW] `server/routes/books.js`
| Route | Query |
|---|---|
| `GET /api/books` | All books, filter by `?grade=&subject=&language=` |
| `GET /api/books/:id` | Book + all units + lessons (joined) |

#### [NEW] `server/routes/lessons.js`
| Route | Query |
|---|---|
| `GET /api/lessons/:id` | Lesson + sections ordered + images |

#### [NEW] `server/routes/quizzes.js`
| Route | Query |
|---|---|
| `GET /api/quizzes/:lessonId` | Match by `lesson_id`, fallback by `subject+grade+unit_number` |

#### [NEW] `server/routes/videos.js`
| Route | Query |
|---|---|
| `GET /api/videos/recommended/:lessonId` | Match by `lesson_title` LIKE, `subject`, `grade`, with `video_purpose` priority |

#### [NEW] `server/routes/search.js`
| Route | Query |
|---|---|
| `GET /api/search?q=` | LIKE search on `sections.content`, `lessons.title`, `quizzes.title` |

#### [NEW] `server/services/recommendations.js`
- `getRelatedQuizzes(lesson)` — ranked by lesson_id match → unit match → keyword match
- `getRecommendedVideos(lesson)` — prioritize `lesson_explanation` purpose, then `problem_solving`, then `exam_review`

---

### Frontend — React 18 + Vite + Tailwind CSS

#### [NEW] `client/src/pages/HomePage.jsx`
- Tabbed grade filter (Grade 10 / 11 / 12)
- Subject pill filters
- Language badge (AR 🇪🇬 / EN / FR)
- Book cards with thumbnail, title, subject

#### [NEW] `client/src/pages/BookPage.jsx`
- Breadcrumb → Grade → Subject → Book
- Accordion: Units expand to show lesson list
- Click lesson → navigate to `/lesson/:id`

#### [NEW] `client/src/pages/LessonPage.jsx`
- Lesson title + breadcrumb
- Sections rendered in order (rich text + inline images)
- Right sidebar (RTL-aware): Related Quizzes + Recommended Videos
- Video cards: YouTube thumbnail, title, trainer, duration, purpose badge
- Quiz cards: title, difficulty badge, question count, quiz type

#### [NEW] `client/src/pages/SearchPage.jsx`
- Search bar at top
- Results grouped by type (Lessons / Quizzes / Videos)
- Highlighted matching terms
- Grade/Subject filter chips

#### [NEW] `client/src/components/` (shared)
- `Navbar.jsx` — logo, search, grade selector, language toggle (AR/EN/FR)
- `RTLWrapper.jsx` — applies `dir="rtl"` and `lang="ar"` dynamically
- `VideoCard.jsx` — YouTube embed thumbnail, purpose badge
- `QuizCard.jsx` — difficulty, type, question count
- `BookCard.jsx` — cover thumbnail, grade/subject/language badges

#### [NEW] `client/src/i18n.js`
- Arabic (primary), English, French translations for all UI labels
- Auto RTL direction when language = 'ar'

---

## Verification Plan

### Automated (Terminal)
```powershell
cd "d:\My WebStie Applications\new studing\SmartEducation"

# Install all deps
npm install

# Run dev (both server + client concurrently)
npm run dev
# Server: http://localhost:3001  |  Client: http://localhost:5173

# Test API endpoints
curl "http://localhost:3001/api/books"
curl "http://localhost:3001/api/books/1"
curl "http://localhost:3001/api/search?q=رياضيات"
```

### Browser Verification
- `localhost:5173` → Homepage shows book grid with grade tabs ✓
- Click any book → unit/lesson tree accordion opens ✓
- Click lesson → sections content loads, sidebar shows videos + quizzes ✓
- Switch language to AR → full RTL layout, Arabic labels ✓
- Search for a term → grouped results appear ✓
