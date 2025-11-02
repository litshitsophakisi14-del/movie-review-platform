const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

console.log('✅ Starting NEW server version...');

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'TEST ROUTE WORKING - New server is running!' });
});

// Health check - NEW VERSION
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'NEW SERVER VERSION IS RUNNING!',
    timestamp: new Date().toISOString()
  });
});

// SEARCH MOVIES - GUARANTEED TO WORK
app.get('/api/movies/search', (req, res) => {
  console.log('🎬 Search endpoint called! Query:', req.query.query);
  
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

  res.json({
    page: 1,
    total_results: 2,
    total_pages: 1,
    results: mockMovies
  });
});

// Popular movies
app.get('/api/movies/popular', (req, res) => {
  const mockMovies = [
    {
      id: 550,
      title: "Fight Club",
      overview: "An insomniac office worker forms an underground fight club.",
      release_date: "1999-10-15",
      poster_path: "/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
      vote_average: 8.4
    }
  ];

  res.json({
    page: 1,
    total_results: 1,
    total_pages: 1,
    results: mockMovies
  });
});

// Simple 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found - NEW SERVER VERSION',
    path: req.originalUrl
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 NEW SERVER VERSION STARTED SUCCESSFULLY!');
  console.log(`📍 Port: ${PORT}`);
  console.log('📋 Available endpoints:');
  console.log('   GET /test');
  console.log('   GET /api/health');
  console.log('   GET /api/movies/search?query=NAME');
  console.log('   GET /api/movies/popular');
  console.log('='.repeat(60));
});