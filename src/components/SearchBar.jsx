import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const q = input.trim();
    if (q) onSearch(q);
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="City name or zip code (e.g. London, 10001)"
        disabled={loading}
      />
      <button type="submit" disabled={loading || !input.trim()}>
        {loading ? '…' : 'Search'}
      </button>
    </form>
  );
}
