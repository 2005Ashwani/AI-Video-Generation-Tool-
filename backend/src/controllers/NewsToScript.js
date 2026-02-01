const { GoogleGenerativeAI } = require("@google/generative-ai");

const SEOKeywords = async (req, res) => {
    try {
        const { title, source, platform, targetAudience, tone } = req.body;

        if (!title || !source || !platform || !targetAudience || !tone) {
            return res.status(400).json({ message: "Title is required!" });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({
            model: "gemini-3-flash-preview"
        });

        const prompt = `You are an AI content engine that generates VIRAL short-form video scripts with
sentence-wise cinematic image prompts for Instagram Reels.

TASK:
Using the provided input metadata, generate a suspenseful, informative viral script
targeted at the specified audience.

INPUT PARAMETERS:
- Title: {{title}}
- Source: {{source}}
- Platform: {{platform}}
- Target Audience: {{targetAudience}}
- Tone: {{tone}}

OUTPUT REQUIREMENTS:
1. Return the response strictly in valid JSON.
2. The top-level JSON structure must be:

{
  "success": true,
  "message": "Viral script with sentence-wise image prompts generated successfully",
  "data": [ ... ]
}

3. The "data" array must contain 20–25 objects.
4. Each object must include:
   - "image_prompt": A highly detailed, cinematic, ultra-realistic image generation prompt
   - "imageScript": One short, punchy narration sentence suitable for a Reel voiceover

IMAGE PROMPT STYLE GUIDELINES:
- Ultra-realistic, 4K, cinematic
- News-documentary visual style
- Strong emotional cues (shock, suspense, fear, hope, authority)
- Camera angles (close-up, wide shot, low angle, over-the-shoulder, etc.)
- Lighting details (cinematic, moody, dramatic, professional)
- Environment descriptions (office, government, urban, student life, airport, etc.)
- Do NOT include text overlays inside the image prompt
- Avoid fictional elements; keep visuals grounded in realism

SCRIPT FLOW RULES:
- Start with a powerful hook
- Build suspense and urgency
- Introduce investigation and authority
- Explain the problem clearly
- Highlight emotional impact on the target audience
- End with a warning or thought-provoking question
- Keep each imageScript under 15 words

CONTENT CONSTRAINTS:
- Base the narrative on the given title and source
- Align strictly with the target audience’s perspective
- Match the requested tone
- Do not mention hashtags, emojis, or platform UI
- Do not add explanations outside JSON

Now generate the output using this input:

{
  "title": "Ghost offices of H-1B employers",
  "source": "Times of India",
  "platform": "Instagram Reels",
  "targetAudience": "Indian students & job seekers",
  "tone": "Suspenseful, Informative"
}
 `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();


        const keywords = JSON.parse(responseText);

        return res.status(200).json({
            data: keywords
        });

    } catch (error) {
        console.error("SEO Error:", error);
        return res.status(500).json({
            message: "Failed to generate SEO keywords",
            error: error.message
        });
    }
};

module.exports = SEOKeywords;