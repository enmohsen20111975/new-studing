# SmartEducation.sbs — Task Checklist (Node.js)

## Phase 1: Project Setup
- [ ] Create `SmartEducation/` folder structure
- [ ] Initialize root `package.json` with monorepo scripts (concurrently)
- [ ] Create `.env` with DB paths + PORT
- [ ] Setup `server/` with Express + better-sqlite3
- [ ] Setup `client/` with Vite + React 18 + Tailwind CSS

## Phase 2: Backend — DB & API Routes
- [ ] `server/db.js` — open all 3/4 SQLite DBs
- [ ] `server/routes/books.js` — /api/books + /api/books/:id
- [ ] `server/routes/lessons.js` — /api/lessons/:id (sections + images)
- [ ] `server/routes/quizzes.js` — /api/quizzes/:lessonId
- [ ] `server/routes/videos.js` — /api/videos/recommended/:lessonId
- [ ] `server/routes/search.js` — /api/search?q=
- [ ] `server/services/recommendations.js` — smart matching logic
- [ ] `server/index.js` — Express with helmet, cors, rate-limit, static serving
- [ ] Test all API routes

## Phase 3: Frontend — React + Vite
- [ ] `client/src/i18n.js` — Arabic/English/French translations
- [ ] `RTLWrapper.jsx` + Navbar with lang toggle
- [ ] `HomePage.jsx` — grade tabs, subject filters, book cards
- [ ] `BookPage.jsx` — unit/lesson accordion tree
- [ ] `LessonPage.jsx` — sections + images + quiz+video sidebar
- [ ] `SearchPage.jsx` — grouped results with highlights
- [ ] Shared components: BookCard, VideoCard, QuizCard
- [ ] Zustand store for filters + language state
- [ ] Tailwind RTL config + Arabic font (Noto Naskh Arabic)

## Phase 4: Integration & Polish
- [ ] Proxy client → server API in vite.config.js
- [ ] Static image serving from /content/
- [ ] Responsive design (mobile-first)
- [ ] Error states + loading skeletons
- [ ] 404 page

## Phase 5: Verification
- [ ] Run `npm run dev` — both server + client start
- [ ] Test all API endpoints
- [ ] Browser test: Homepage → Book → Lesson flow
- [ ] Verify RTL layout in Arabic mode
- [ ] Create README.md
