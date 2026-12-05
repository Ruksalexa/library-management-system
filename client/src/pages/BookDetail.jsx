
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Book not found.');
          }

          throw new Error('Could not load book details.');
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading book details...</p>;
  }

  if (error) {
    return (
      <div className="detail-page">
        <p className="error-message">{error}</p>
        <Link to="/">← Back to books</Link>
      </div>
    );
  }

  if (!book) {
    return <p className="status-message">Book not found.</p>;
  }

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← Back to books</Link>

      <article className="detail-card">
        <div className="detail-cover">
          <span>📚</span>
        </div>

        <div className="detail-info">
          <p className="eyebrow">BOOK DETAILS</p>
          <h1>{book.title}</h1>

          <p className="detail-author">By {book.author}</p>

          <div className="detail-list">
            <p><strong>ISBN:</strong> {book.isbn}</p>
            <p><strong>Genre:</strong> {book.genre?.name || 'Not specified'}</p>
            <p><strong>Published year:</strong> {book.publishedYear || 'Not specified'}</p>
            <p><strong>Total copies:</strong> {book.totalCopies}</p>
            <p><strong>Available copies:</strong> {book.availableCopies}</p>
          </div>
        </div>
      </article>
    </div>
  );
}

export default BookDetail;
