import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { isValidUrl, isValidShortcode, isValidExpiry } from '../utils/validator';
import { Log } from '../utils/logHelper';

export default function ShortenForm({ onShorten }) {
  const [urls, setUrls] = useState([{ url: '', expiry: '', shortcode: '' }]);
  const [error, setError] = useState('');

  const handleChange = (idx, field, value) => {
    const updated = urls.slice();
    updated[idx][field] = value;
    setUrls(updated);
  };

  const addRow = () => {
    if (urls.length < 5) setUrls([...urls, { url: '', expiry: '', shortcode: '' }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate input for all rows
    for (let i = 0; i < urls.length; i++) {
      const { url, expiry, shortcode } = urls[i];
      if (!isValidUrl(url)) {
        setError(`Row ${i+1}: Invalid URL`);
        await Log('frontend', 'warn', 'component', `Row ${i+1} invalid URL`);
        return;
      }
      if (shortcode && !isValidShortcode(shortcode)) {
        setError(`Row ${i+1}: Invalid shortcode`);
        await Log('frontend', 'warn', 'component', `Row ${i+1} invalid shortcode`);
        return;
      }
      if (expiry && !isValidExpiry(expiry)) {
        setError(`Row ${i+1}: Invalid expiry`);
        await Log('frontend', 'warn', 'component', `Row ${i+1} invalid expiry`);
        return;
      }
    }
    setError('');
    // If valid, send to backend
    onShorten(urls);
    await Log('frontend', 'info', 'component', 'Shorten submitted for all entries');
  };

  return (
    <Box>
      <Typography variant="h5">Shorten up to 5 URLs</Typography>
      {urls.map((row, idx) => (
        <Box key={idx} sx={{ mb: 2 }}>
          <TextField
            label="URL"
            value={row.url}
            onChange={e => handleChange(idx, 'url', e.target.value)}
            sx={{ mr: 2 }}
          />
          <TextField
            label="Expiry (min)"
            value={row.expiry}
            onChange={e => handleChange(idx, 'expiry', e.target.value)}
            sx={{ mr: 2 }}
          />
          <TextField
            label="Shortcode (opt.)"
            value={row.shortcode}
            onChange={e => handleChange(idx, 'shortcode', e.target.value)}
          />
        </Box>
      ))}
      {urls.length < 5 && <Button onClick={addRow}>Add URL</Button>}
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      {error && <Typography color="error">{error}</Typography>}
    </Box>
  );
}
