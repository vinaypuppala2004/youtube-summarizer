const axios = require("axios");

async function fetchTranscript(youtubeUrl) {
    const urlObj = new URL(youtubeUrl);
    const videoId = urlObj.searchParams.get("v");
    if (!videoId)  throw new Error("Invalid YouTube link");
    const options = {
        method: 'GET',
        url: 'https://youtube-transcript3.p.rapidapi.com/api/transcript',
        params: {
            videoId: videoId
        },
        headers: {
            'x-rapidapi-key': '50b60ab332msh6a6ba05348e4cf8p1e28fejsn3147487749e2',
            'x-rapidapi-host': 'youtube-transcript3.p.rapidapi.com'
        }
    };

    try {
        const response = await axios.request(options);
        const fullTranscript = response.data.transcript.map(t => t.text).join(" ");
        return fullTranscript
    } catch (err) {
        console.error("Transcript API error:", err.response?.data || err.message);
        throw new Error("error while fetching transcript");
    }
}

module.exports = { fetchTranscript };


