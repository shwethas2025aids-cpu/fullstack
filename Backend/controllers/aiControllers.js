
const openrouter = require('../config/openrouter');

const askAi = async (req, res) => {
    try {
        const { prompt } = req.body;

        // Validate prompt
        if (typeof prompt !== 'string' || !prompt.trim()) {
            return res.status(400).json({
                message: 'Prompt is required'
            });
        }

        // Check prompt length
        if (prompt.length > 2000) {
            return res.status(400).json({
                message: 'Prompt is too long'
            });
        }

        // OpenRouter API call
        const response = await openrouter.chat.completions.create({
            model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
            messages: [
                {
                    role: 'user',
                    content: prompt.trim()
                }
            ],
            max_tokens: 1000
        });

        // Get AI answer
        const answer = response.choices[0].message.content;

        return res.status(200).json({
            answer
        });

    } catch (error) {
        console.error('AI Error:', error.message);

        return res.status(500).json({
            message: 'AI service failed'
        });
    }
};

module.exports = { askAi };
