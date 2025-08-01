import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Log } from '../utils/logHelper';

export default function Statistics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchStats() {
      try {
        const resp = await fetch('http://localhost:5000/api/statistics');
        const result = await resp.json();
        setData(result);
        await Log('frontend', 'info', 'component', 'Fetched statistics');
      } catch {
        await Log('frontend', 'error', 'component', 'Failed fetching stats');
      }
    }
    fetchStats();
  }, []);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5">URL Statistics</Typography>
      {data.map((item, idx) => (
        <Paper key={idx} sx={{ p: 2, mt: 2 }}>
          <Typography>Short URL: https://short.url/{item.shortcode}</Typography>
          <Typography>Original URL: {item.url}</Typography>
          <Typography>Created: {item.createdAt}</Typography>
          <Typography>Expiry: {item.expiry}</Typography>
          <Typography>Clicks: {item.clicks}</Typography>
          {item.clickDetails.map((click, cidx) => (
            <Box key={cidx} sx={{ ml: 3 }}>
              <Typography>Click Time: {click.time}</Typography>
              <Typography>Referrer: {click.referrer}</Typography>
              <Typography>Location: {click.location}</Typography>
            </Box>
          ))}
        </Paper>
      ))}
    </Box>
  );
}
