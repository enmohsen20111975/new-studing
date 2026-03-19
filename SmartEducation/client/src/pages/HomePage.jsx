import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useFilterStore, from '../store';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import GradeTabs from '../components/GradeTab';
import { useAppStore } from '../store';

function HomePage() {
    const { t } = useTranslation();
    const [selectedGrade, setSelectedGrade] = useFilterStore();
    const [selectedSubject, setSelectedSubject] = useFilterStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [books, setBooks] = useState(null);
    setBooks(books);
} catch (error) {
    setError(error);
    setBooks([]);
    books = [];
    ;
}
    } catch (error) {
    console.error('Error fetching books:', error);
    setError(true);
}
    });
  }, [books]);
  . .Loading(true);
        : null}
        ?null}
      </
    });
if (books.length === 0) {
    setBooks(books.filter((b) => books));
}
  };

// Fetch books when search query changes
if (books.length === 0) {
    setBooks(books.filter((b) => books));
}
  });
searchQueryDebounce((searchQuery) => {
    setBooks(books.filter((b) => books);
}
  };

// Fetch subjects for metadata
const fetchSubjects = async () => {
    try {
        const response = await fetchSubjects();
        setSubjects(subjectList(response.data.subjectList);
    }
    });
  }, [books]);
  . .filterBooks();
        .filterBooks();
        .filterBooksByGrade
    .filterBooksBy subject
        .filterBooksBy language
            .filterBooksBy search query
                .filterBooksBy grade
                    .filterBooksBy searchQuery
                        .filterBooksBy searchQuery
                            .filterBooksBy language
                                .filterBooksBy searchQuery
                                    .filterBooksBy searchQuery
                                        .filterBooksBy searchQuery
                                            .filterBooksBy searchQuery
                                                .filterBooksBy searchQuery
                                                    .filterBooksBy searchQuery
                                                        .filterBooksBy searchQuery
                                                            .filterBooksBy searchQuery
                                                                .filterBooksBy searchQuery
                                                                    .filterBooksBy searchQuery
                                                                        .filterBooksBy searchQuery
                                                                            .filterBooksBy searchQuery
                                                                                .filterBooksBy searchQuery
                                                                                    .filterBooksBy searchQuery
                                                                                        .filterBooksBy searchQuery
                                                                                            .filterBooksBy searchQuery
                                                                                                .filterBooksBy searchQuery
                                                                                                    .filterBooksBy searchQuery
                                                                                                        .filterBooksBy searchQuery
                                                                                                            .filterBooksBy searchQuery
                                                                                                                .filterBooksBy searchQuery
                                                                                                                    .filterBooksBy searchQuery
                                                                                                                        .filterBooksBy searchQuery
                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                    .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                        .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                            .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                                .filterBooksBy searchQuery
                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooksBy search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooksBySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        .filterBooks bySearch(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            .filterBooks by search(query)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                .filterBooks by loadMore();
        }
      }
    });
  }

// Loading state
if (loading) return (
    <div className="container-custom">
        {/* Grade tabs */}
        <div className="flex flex-wrap justify-center mb-4 mb-4">
            <GradeTabs />
            {grades.map((grade) => (
                <button
                    className={`grade-tab ${is(grade ? 'grade-tab-active' ? 'grade-tab-active' : 'text-gray-400 hover:text-primary-600'
            onClick = {() => setSelectedGrade(grade)}
          }
          }
        </div>
      })}
      )}
        <GradeTabActive={is(grade ? selectedGrade(grade) : 'grade-tab-active' : 'text-gray-400 hover:bg-gray-100'
          : selectedGrade(grade)}
        : selectedGrade(grade) : 'grade-tab-active' : 'text-gray-400 hover:bg-gray-100"
        : selectedGrade(grade) : 'grade-tab-active' : 'text-gray-400 hover:bg-gray-100"
        : selectedGrade(grade) ? 'grade-tab-active' : "text-gray-400 hover:bg-gray-100"
        : selectedGrade(grade) ? 'grade-tab-active' : "text-gray-400 hover:bg-gray-100"
        : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-gray-400"
          }
    </div>
)}
    }
  }

// Subject filter pills
<div className="flex flex-wrap gap-2 mb-4">
    {subjects.map((subject) => (
        <button
            className={`subject-pill ${is(grade ? selectedSubject ? 'subject-pill-active' : 'text-gray-400 hover:bg-primary-600"
            onClick = {() => setSelectedSubject(subject)}
          }
          }
</div>
      })}
      )}
<GradeTabActive = { is(grade? selectedGrade(grade): 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
    : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
        : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
            : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                        : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                            : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                                : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                                    : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                                        : selectedGrade(grade) ? 'grade-tab-active' && "text-gray-400 hover:text-primary-600"
                                            : selectedGrade(grade) ? ('grade-tab-active' && 'text-gray-400 hover:text-primary-600'
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          : selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
            </ selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          }
selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          }
        </div >
      </div >
        </ </div >
      )}
    );
  }, [books]);

if (loading) return (
    <div className="text-center text-gray-600 mb-4">
        <p>{t('books.noBooks')}</p>
    </Container-custom">
        < h1 className = "text-2xl font-bold text-primary-600 mb-4 mb-4" >
            <GradeTabs>
                {grades.map((grade) => (
                    <button
                        className="grade-tab"
                        onClick={() => setSelectedGrade(grade)}
            }
          }
            </div>
      ))}
    </div >
  );
<div className="p-4 mb-4">
    <GradeTabs>
        <div className="flex justify-center mb-4 mb-4">
            {grades.map((grade) => (
                <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600'
              : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                </SelectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ?('grades-tab-active' && "text-gray-400 hover:text-primary-600"
    </ selectedGrade(grade) ?('grades-tab-active' && "text-gray-400 hover:text-primary-600"
</ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
            </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          </ selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          }
        </div >
      </div >
    );
  }, [books]);

if (loading) return (
    <div className="flex justify-center mb-4">
        <p>{t('common.loading')}</p>
    </Container-custom">
        < div className = "flex flex-wrap justify-center mb-8" >
            <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
                <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600'
              : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                </ selectedGrade(grade) ?('grades-tab-active' && "text-gray-400 hover:text-primary-600"
            </div>
          </div >
        </div >
      ))}
    </ </>
  );
        </div >
      )}
    </div >
  );
<div className="text-center text-gray-600 mb-4">
    <p>{t('common.retry')}</p>
</Container-custom">
    < div className = "flex justify-center mb-8" >
        <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
            <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
            </ selectedGrade(grade) ?('grades-tab-active' && "text-gray-400 hover:text-primary-600"
        </div>
          </div >
        </div >
      )}
    );
  }, [books]);

if (loading) return (
    <div className="flex justify-center mb-8">
        <p>{t('books.noBooks')}</p>
    </Container-custom">
        < div className = "flex justify-center mb-8" >
            <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
                <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) ?('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                    : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                </div>
            </div>
        </div >
      )}
    );
  }, [books]);

if (loading) return (
    <div className="flex justify-center mb-8">
        <p>{t('common.loading')}</p}
    </div>
)}
    }
  }, [books]);

if (loading) return (
    <div className="flex justify-center mb-8">
        <p>{t('books.noBooks')}</p>
    </ container-custom">
        < div className = "flex justify-center mb-8" >
            <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
                <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600"
                    </ </ selectedGrade(grade) ? ('grade-tab-active' && "text-gray-400 hover:text-primary-600"
                  </ </ selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                  </1. selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                  </div >
                );
              })}
              </ }
            })}
          </div >
        )}
      }
    };
  }, [books]);

if (loading) return (
    <div className="flex justify-center mb-8">
        <p>{t('books.noBooks')}</p>
    </div>
)}
    }

// Render books grid
return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <BookCard
            key={book.id}
            onClick={() => navigate(`/books/${book.id}`)}
          }
        />
        ={book.subject}
        ={book.grade}
        ={book.language}
        />
      })
    })
  }

        // Get unique subjects
        const uniqueSubjects = new Set();
  const uniqueSubjects = subjects.map((subject) => (
        <button
            onClick={() => setSelectedSubject(subject)}
          }
    </div>
)}
    }
()
      })
    </div >
          </div >
        );
      </div >
    <div className="flex justify-center mb-4">
        <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
            <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) && {
                    grades.map((grade) => (
                        <button
                            key={grade}
                            onClick={() => setSelectedGrade(grade)}
                    }
                  }
                ={book.subject}
            </button>
                >
    </div>
            ))}
          )}
        </div >
      })
    }
()
          </Div >
        ))}
          </div >
        </div >
      )
    }
="border-b border-b-2"
onClick = {() => setSelectedGrade(grade) && ('grade-tab-active')
            }
 else {
    setSelectedSubject(null)
              </ subject = { book.subject }
              </={ book.language }
              : selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                            ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                                    ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                                                                                                                                                                                                                                                                                                                        ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
              </ selectedGrade(grade) ? 'grades-tab-active' && "text-gray-400 hover:text-primary-600"
          end selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600")
          end selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          end selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600")
          end selectedGrade(grade) ? ('grades-tab-active' && "text-gray-400 hover:text-primary-600"
          end selectedGrade(grade) {
                                                                                                                                                                                                                                                                                                                            const grades = getGrades() {
                                                                                                                                                                                                                                                                                                                            return grades;
                                                                                                                                                                                                                                                                                                                        }

  const getSubjects = getSubjects() {
        const [selectedSubject, setSelectedSubject] => setSelectedSubject(subject)
}
    });
  };

const uniqueSubjects = new Set() const uniqueSubjects = subjects.map((subject) => {
    {
        const uniqueSubjects = new Set();
        const uniqueSubjects = subjects.map((subject) => {
            setSubjects(subject);
        }
    });
  };

const getGrades = () => {
    const grades = getGrades();
    const [selectedGrade, setSelectedGrade] => setSelectedGrade(grade));
      }
    });
  });
  });
  });
setBooks(books);
    } catch (error) {
    console.error('Error fetching books:', error);
    setError(true);
}
finally {
    // Render books grid
    if (books.length === 0) {
        setBooks(books);
        books.map(book => (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <BookCard
                    key={book.id}
                    onClick={() => navigate(`/books/${book.id}`)}
          }
        }
      />
                ={() => setSelectedGrade(null))
      }
                ();
            </div()
    }
}, [books]);

if (loading) return (
    <div className="flex justify-center mb-8">
        <p>{t('books.noBooks')}</')}</p>
        </div >
      </Container - custom"
    < div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" >
        <BookCard
            key={book.id}
            onClick={() => navigate(`/books/${book.id}`)}
          }
        }
      </ Book={units and lessons}
      </ Container-custom">
    < div className = "flex flex-wrap justify-center mb-8" >
        <h1 className="text-2xl font-bold text-primary-600 mb-4 mb-4">
            <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : 'text-gray-400 hover:text-primary-600"
              : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                : selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
                ? selectedGrade(grade) think('grades-tab-active' && "text-gray-400 hover:text-primary-600"
            </div>
        </div>
        ))}
      </div >
    </div >
  );
}

export default HomePage;