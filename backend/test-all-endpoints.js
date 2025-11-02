const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAllEndpoints() {
  console.log('🧪 Testing All Backend Endpoints...\n');
  
  try {
    // 1. Test Health
    console.log('1. Testing Health Endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health:', healthResponse.data.status);
    
    // 2. Test Popular Movies
    console.log('\n2. Testing Popular Movies...');
    const popularResponse = await axios.get(`${BASE_URL}/movies/popular`);
    console.log('✅ Popular Movies:', popularResponse.data.results.length, 'movies found');
    console.log('   First movie:', popularResponse.data.results[0]?.title);
    
    // 3. Test Movie Search
    console.log('\n3. Testing Movie Search...');
    const searchResponse = await axios.get(`${BASE_URL}/movies/search?query=avengers`);
    console.log('✅ Movie Search:', searchResponse.data.results.length, 'results found');
    console.log('   First result:', searchResponse.data.results[0]?.title);
    
    // 4. Test Movie Details
    console.log('\n4. Testing Movie Details...');
    const detailsResponse = await axios.get(`${BASE_URL}/movies/550`); // Fight Club
    console.log('✅ Movie Details:', detailsResponse.data.title);
    console.log('   Rating:', detailsResponse.data.vote_average);
    
    // 5. Test Creating a Review
    console.log('\n5. Testing Review Creation...');
    const reviewData = {
      movieId: 550,
      movieTitle: "Fight Club",
      rating: 5,
      comment: "Amazing movie with great plot twists!",
      author: "Test User"
    };
    const createResponse = await axios.post(`${BASE_URL}/reviews`, reviewData);
    console.log('✅ Review Created:', createResponse.data.id);
    console.log('   Movie:', createResponse.data.movieTitle);
    
    // 6. Test Getting All Reviews
    console.log('\n6. Testing Get All Reviews...');
    const reviewsResponse = await axios.get(`${BASE_URL}/reviews`);
    console.log('✅ All Reviews:', reviewsResponse.data.length, 'reviews found');
    
    // 7. Test Updating a Review
    console.log('\n7. Testing Review Update...');
    const reviewId = createResponse.data.id;
    const updateResponse = await axios.put(`${BASE_URL}/reviews/${reviewId}`, {
      rating: 4,
      comment: "Still great but watched it too many times!"
    });
    console.log('✅ Review Updated:', updateResponse.data.rating, 'stars');
    
    // 8. Test Deleting a Review
    console.log('\n8. Testing Review Deletion...');
    await axios.delete(`${BASE_URL}/reviews/${reviewId}`);
    console.log('✅ Review Deleted');
    
    // 9. Final Reviews Count
    console.log('\n9. Final Reviews Count...');
    const finalReviews = await axios.get(`${BASE_URL}/reviews`);
    console.log('✅ Final Reviews Count:', finalReviews.data.length);
    
    console.log('\n🎉 ALL ENDPOINTS WORKING PERFECTLY!');
    console.log('🚀 Your backend is ready for frontend development!');
    
  } catch (error) {
    console.log('❌ Test failed:');
    console.log('Error:', error.response?.data || error.message);
  }
}

testAllEndpoints();