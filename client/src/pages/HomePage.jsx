
import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`);

        if (!response.ok) {
          throw new Error('Could not load genres.');
        }

        const data = await response.json();
        setGenres(data);
      } catch (error) {
        setGenreError(error.message);
      }
    }

    fetchGenres();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <p className="eyebrow">YOUR NEXT GREAT READ</p>
        <h1>Discover your next favourite book.</h1>
        <p>Browse our collection and find something worth reading.</p>
      </section>

      <section className="catalog-section">
        <div className="catalog-heading">
          <div>
            <h2>Explore our collection</h2>
            <p>Find books by title, author or genre.</p>
          </div>
        </div>

        <div className="filters">
          <SearchBar onSearch={setSearch} />

          <select
            className="genre-select"
            value={genreId}
            onChange={(event) => setGenreId(event.target.value)}
          >
            <option value="">All genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {genreError && (
          <p className="error-message">{genreError}</p>
        )}

        <BookGrid genreId={genreId} search={search} />
      </section>
    </div>
  );
}

export default HomePage;
