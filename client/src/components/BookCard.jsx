

import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isAdded = readingList.some((item) => item.id === book.id);

  return (
    <article className="book-card">
      <div className="book-cover">
        <span>📖</span>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="book-author">By {book.author}</p>
        <p className="book-genre">
          {book.genre?.name || 'Uncategorized'}
        </p>
        <p className="book-copies">
          Available copies: {book.availableCopies ?? 'N/A'}
        </p>

        <Link to={`/books/${book.id}`} className="details-link">
          View details →
        </Link>

        <button
          type="button"
          onClick={() =>
            isAdded ? removeBook(book.id) : addBook(book)
          }
        >
          {isAdded ? 'Remove from reading list' : 'Add to reading list'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;

