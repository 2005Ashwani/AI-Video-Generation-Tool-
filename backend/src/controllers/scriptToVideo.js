const Replicate = require("replicate");

const replicate = new Replicate({
  auth: "r8_KtuC2wXzFgdAr1u8QCUdqlAQsTcQJhr2OvsG9"
});

const generateImages = async (req, res) => {
  try {
    const prompts = req.body;
    const results = [];

    for (let i = 0; i < prompts.length; i++) {
      const prompt = prompts[i].imagePrompt;

      const output = await replicate.run(
        "stability-ai/stable-diffusion-2-1:db21e45c2a2e3e49b3f74b15b48c12c8a5f6a0bfa1e4c5e5f7d8e1a5a3c6e9b",
        {
          input: {
            prompt: prompt,
            width: 512,
            height: 512,
            num_outputs: 1,
            guidance_scale: 7.5,
            num_inference_steps: 30
          }
        }
      );

      results.push({
        imagePrompt: prompt,
        imageUrl: output[0]
      });
    }

    res.status(200).json({
      success: true,
      message: "Images generated successfully",
      data: results
    });

  } catch (error) {
    console.error("Replicate Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate images",
      error: error.message
    });
  }
};

module.exports = generateImages;
