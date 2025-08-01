import React, { useState } from 'react';
import ShortenForm from './utils/ShortenForm';
import Statistics from './utils/Statistics';
import { Container } from '@mui/material';

function App() {
  const [shortened, setShortened] = useState([]);

  const handleShorten = async (urls) => {
    // POST each URL to your backend (batching possible)
    const results = await Promise.all(urls.map(async (row) => {
      const resp = await fetch('http://localhost:5000/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(row),
      });
      return await resp.json();
    }));
    setShortened(results);
  };

  return (
    <Container>
      <ShortenForm onShorten={handleShorten} />
      <Statistics />
      {/* Optionally show results */}
    </Container>
  );
}

export default App;
