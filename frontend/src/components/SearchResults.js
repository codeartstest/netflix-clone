import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from './MovieCard';
import { movieService } from '../services/api';
import '../styles/SearchResults.css';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError('');
    movieService
      .search(query)
      .then((res) => setResults(res.data.results || res.data || []))
      .catch(() => setError('Failed to fetch search results. Please try again.'))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="search-results-page">
      <div className="search-results-container">
        <h1 className="search-results-heading">
          {query ? `Search results for "${query}"` : 'Search'}
        </h1>
        {loading && <div className="search-loading">Searching...</div>}
        {error && <div className="search-error">{error}</div>}
        {!loading && !error && results.length === 0 && query && (
          <div className="search-empty">
            <p>No results found for "{query}"</p>
            <p>Try different keywords or browse our categories.</p>
          </div>
        )}
        {!loading && results.length > 0 && (
          <div className="search-results-grid">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;