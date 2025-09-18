import React from 'react';

export default function Header({ search, setSearch, total }) {
  return (
    <header className="site-header">
      <div className="container">
        <div className="brand">indeed<span className="dot">.</span>like</div>
        <div className="searchbar">
          <input
            type="text"
            placeholder="What (job title, company) or Where (city)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search jobs"
          />
          <button onClick={() => {}} aria-label="Search">
            Search
          </button>
        </div>
        <div className="meta">{total} jobs</div>
      </div>
    </header>
  );
}
