import React, 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppStore } from './store';
import { getDirection } from './i18n';
import Navbar from './components/Navbar';
import RTLWrapper from './components/RTLWrapper';
import HomePage from './pages/HomePage';
import BookPage from './pages/BookPage';
import LessonPage from './pages/LessonPage';
import SearchPage from './pages/SearchPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    const { t } = useTranslation();
    const { language } = useAppStore();
    const direction = getDirection(language);

    return (
        <RTLWrapper>
            <div className="min-h-screen flex flex-col bg-gray-50" dir={direction}>
                <Navbar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/book/:id" element={<BookPage />} />
                        <Route path="/lesson/:id" element={<LessonPage />} />
                        <Route path="/search" element={<SearchPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </main>
                <footer className="bg-white border-t py-6 mt-8">
                    <div className="container-custom text-center text-gray-600 text-sm">
                        <p>{t('footer.rights')} © {new Date().getFullYear()} SmartEducation.sbs</p>
                        <p className="mt-1">{t('footer.developedBy')}: SmartEducation Team</p>
                    </div>
                </footer>
            </div>
        </RTLWrapper>
    );
}

export default App;
