const axios = require('axios');

async function openai(prompt) {
    const options = {
    method: 'POST',
    url: 'https://chatgpt-42.p.rapidapi.com/gpt4',
    headers: {
        'x-rapidapi-key': '50b60ab332msh6a6ba05348e4cf8p1e28fejsn3147487749e2',
        'x-rapidapi-host': 'chatgpt-42.p.rapidapi.com',
        'Content-Type': 'application/json'
    },
    data: {
        messages: [
        {
            role: 'user',
            content: prompt
        }
        ],
        web_access: false
    }
    };
   
    try {
        const response = await axios.request(options);
        return response.data.result;
    } catch (err) {
        console.error("OpenAI API Error:", err.response?.data || err.message);
        throw new Error("Error while fetching OpenAI response");
    }
    
}

module.exports = { openai };