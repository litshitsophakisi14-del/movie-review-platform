const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Mock data for testing
const mockMovies = [
  {
    id: 1,
    title: "The Avengers",
    overview: "Earth's mightiest heroes must come together.",
    release_date: "2012-05-04",
    poster_path: "/cezWGskPY5x7GaglTTRN4Fugfb8.jpg",
    vote_average: 7.5
  },
  {
    id: 2, 
    title: "Avengers: Endgame",
    overview: "The grave course of events set in motion by Thanos.",
    release_date: "2019-04-26",
    poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    vote_average: 8.3
  }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

app.get('/api/movies/search', (req, res) => {
  const { query } = req.query;
  const filteredMovies = mockMovies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  res.json({
    page: 1,
    total_results: filteredMovies.length,
    total_pages: 1,
    results: filteredMovies
  });
});

app.get('/api/movies/popular', (req, res) => {
  res.json({
    page: 1,
    total_results: mockMovies.length,
    total_pages: 1,
    results: mockMovies
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Simple server running on port ${PORT}`);
});