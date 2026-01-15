function weatherData(){
    const api_key = 'f26e0f58672a470886c95821250312';
    const base_url = 'http://api.weatherapi.com/v1';
    const server = 'http://localhost:4000/v1';
    return {api_key, base_url, server};
} 

module.exports = {weatherData};