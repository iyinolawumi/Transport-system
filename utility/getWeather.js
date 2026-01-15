const {weatherData} = require('./encode');
const axios = require('axios');

const base_url = weatherData().base_url;
const api_key = weatherData().api_key;

async function getWeather(destination) {
  try {
    const response = await axios.get(`${base_url}/current.json`, {
      params: {
        key: api_key,
        q: destination
      }
    });
    // console.log(response.data.current);
    return response.data.current.condition.text; 
     
  } catch (error) {
    console.error("Weather API error:", error.message);
  }
};

// getWeather('Abuja');

module.exports = {getWeather};
