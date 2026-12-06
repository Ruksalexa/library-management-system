
import { createContext, useContext, useEffect, useReducer } from 'react';

const ReadingListContext = createContext();

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const alreadyAdded = state.some(
        (book) => book.id === action.payload.id
      );

      if (alreadyAdded) return state;

      return [...state, action.payload];
    }

    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload);

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
}

function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem('readingList');
    return savedList ? JSON.parse(savedList) : [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialReadingList
  );

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  function addBook(book) {
    dispatch({ type: 'ADD_BOOK', payload: book });
  }

  function removeBook(bookId) {
    dispatch({ type: 'REMOVE_BOOK', payload: bookId });
  }

  function clearList() {
    dispatch({ type: 'CLEAR_LIST' });
  }

  return (
    <ReadingListContext.Provider
      value={{ readingList, addBook, removeBook, clearList }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  return useContext(ReadingListContext);
}
