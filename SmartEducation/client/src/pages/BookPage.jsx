import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useFilterStore, from '../store';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import GradeTabs from '../components/GradeTab';

function BookPage() {
    const { t } = useTranslation();
    const { bookId } = useParams();
    const [selectedGrade, setSelectedGrade] = useFilterStore();
    const [selectedSubject, setSelectedSubject] = useFilterStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [books, setBooks] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedUnits, setExpandedUnits] = useState([]);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await fetch(`/api/books/${bookId}`);
                if (response.success) {
                    setBooks(response.data.units || []);
                    // Get first lesson for accordion
                    const firstLessonId = response.data.units[0]?.lessons[0];
                    setExpandedUnits([firstLessonId]);
                } else {
                    setBooks([]);
                }
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchBook();
    }, [searchQuery]);

    fetchBook();
}, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
  }, [searchQuery, setSearchQuery] = useState('');
setBooks(books);
  }, [selectedGrade, selectedSubject]);

fetchBook()
    .catch(error) {
    console.error('Error fetching books:', error);
    setError(error);
}
    } finally {
    setLoading(false);
}
  };

if (loading) return (
    <div className="text-center text-gray-600 py-8">
        <p>{t('books.noBooks')}</p>
    </div>
      </div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
      </div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
      </Div}
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
          </Div >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
          </Div >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
      </Div
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div}
testDiv
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div}
testDiv
        </div >
      </Div >
      </Div
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div}
testDiv
        </div >
      </Div >
      </Div
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mb-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
    </div >
  );
            </div >
          </div >
        ))}
      </div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
        </div >
      </Div >
    </div >
  </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
          </div >
          </Div >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
          </div >
          </div >
          </Div >
        </div >
      </Div >
    </div >
  );
<div className="flex justify-center mm-8">
    <p>{t('books.selectBook')}</p>
</div>
testDiv
          </div >
    <div className="flex justify-center mb-8">
        <p>{t('books.selectBook')}</p>
    </div>
testDiv
          </div >
    <div className="flex justify-center mb-8">
        <p>{t('books.selectBook')}</p>
    </div>
testDiv
          </div >
    <div className="flex justify-center mb-8">
        <p>{t('books.selectBook')}</p>
    </div>
testDiv
          </div >
    <div className="flex justify-center mb-8">
        <p>{t('books.selectBook')}</p>
    </div>
testDiv
          </div >
    <div className="flex justify-center mb-8">
        <p>{t('books.selectBook')}</p>
    </div>
          </ testDiv
        </div >
      </div >
    </div >
  );
}

export default BookPage;
