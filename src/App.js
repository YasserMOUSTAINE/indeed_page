import React, { useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import JobList from './components/JobList.jsx';
import { jobs as allJobs } from './data/jobs';

function App() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allJobs;
    return allJobs.filter((j) =>
      [j.title, j.company, j.location].some((v) => v.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div className="App app-root">
      <Header search={search} setSearch={setSearch} total={filtered.length} />
      <main className="container main-content">
        <JobList jobs={filtered} />
      </main>
    </div>
  );
}

export default App;
