const {fetchTranscript} = require("../services/transcript");
const {openai} = require("../services/openai");

async function getSummary(req, res) {
    try {
        const { youtubeUrl } = req.body;

        const transcript = await fetchTranscript(youtubeUrl);
        
        
        const prompt = `Please provide a detailed summary of the following video transcript:\n\n${ transcript }`;

        const response = await openai(prompt);

        res.json({response});

    } catch(err) {
        console.log(err);
        res.status(500).json({message: "error while getting summary", error: err.message});
    }
}

async function getBulletPoints(req, res) {
    try {
        const { youtubeUrl } = req.body;

        const transcript = await fetchTranscript(youtubeUrl);
        
        const prompt = `Extract the most important key points from the following transcript. Present them as clear, concise bullet points:\n\n${ transcript }`;

        const response = await openai(prompt);

        res.json({response});

    } catch(err) {
        console.log(err);
        res.status(500).json({message: "error while getting bulletPoinnts", error: err.message});
    }
}

async function getShortSummary(req, res) {
    try {
        const { youtubeUrl } = req.body;

        const transcript = await fetchTranscript(youtubeUrl);
        
        const prompt = `Provide a short, clear summary of the following transcript, highlighting only the most essential information::\n\n${ transcript }`;

        const response = await openai(prompt);
        res.json({response});
    } catch(err) {
        console.log(err);
        res.status(500).json({message: "error while getting shortSummary", error: err.message});
    }
}

module.exports = { getSummary, getBulletPoints, getShortSummary };