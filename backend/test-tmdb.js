const axios = require('axios');
require('dotenv').config();

async function testTMDB() {
  const API_KEY = process.env.TMDB_API_KEY;
  
  console.log('Testing TMDB API Key:', API_KEY ? 'Present' : 'Missing');
  
  if (!API_KEY) {
    console.log('❌ TMDB_API_KEY is missing from .env file');
    return;
  }

  try {
    // Test direct TMDB API call
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/550?api_key=${API_KEY}`
    );
    
    console.log('✅ TMDB API is working!');
    console.log('Movie:', response.data.title);
    
  } catch (error) {
    console.log('❌ TMDB API test failed:');
    if (error.response?.status === 401) {
      console.log('Invalid API key. Please check your TMDB_API_KEY in .env file');
    } else {
      console.log('Error:', error.message);
    }
  }
}

testTMDB();
