import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Main application store
export const useAppStore = create(
    persist(
        (set) => ({
            language: 'ar',
            setLanguage: (lang) => set({ language: lang }),
            theme: 'light',
            toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
            sidebarOpen: true,
            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
            setSidebarOpen: (open) => set({ sidebarOpen: open }),
        }),
        { name: 'smart-education-settings', partialize: (state) => ({ language: state.language, theme: state.theme }) }
    )
);

// Filters store
export const useFilterStore = create(
    persist(
        (set) => ({
            selectedGrade: null,
            setSelectedGrade: (grade) => set({ selectedGrade: grade }),
            selectedSubject: null,
            setSelectedSubject: (subject) => set({ selectedSubject: subject }),
            clearFilters: () => set({ selectedGrade: null, selectedSubject: null }),
        }),
        { name: 'smart-education-filters' }
    )
);

// Navigation store
export const useNavigationStore = create((set) => ({
    currentBook: null,
    setCurrentBook: (book) => set({ currentBook: book }),
    currentLesson: null,
    setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
    expandedUnits: [],
    toggleUnit: (unitId) => set((state) => ({
        expandedUnits: state.expandedUnits.includes(unitId)
            ? state.expandedUnits.filter(id => id !== unitId)
            : [...state.expandedUnits, unitId]
    })),
    setExpandedUnits: (units) => set({ expandedUnits: units }),
    clearNavigation: () => set({ currentBook: null, currentLesson: null, expandedUnits: [] })
}));

// UI state store
export const useUIStore = create((set) => ({
    mobileMenuOpen: false,
    setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
    toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
    searchModalOpen: false,
    setSearchModalOpen: (open) => set({ searchModalOpen: open }),
    toasts: [],
    addToast: (toast) => set((state) => ({ toasts: [...state.toasts, { id: Date.now(), ...toast }] })),
    removeToast: (id) => set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) }))
}));
