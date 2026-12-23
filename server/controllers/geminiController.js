
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = "gemini-3.8-flash";

async function generateAIResponse(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is not configured");
  }

  console.time("Gemini API Time");

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
  });

  console.timeEnd("Gemini API Time");

  return response.text;
}

// Explain notes or suggest improvements
const explainContent = async (req, res) => {
  try {
    const {
      text,
      language = "simple English",
      action = "explain",
    } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Content is required",
      });
    }

    let prompt;

    if (action === "improve") {
      prompt = `Review the following project note.

Suggest practical improvements to make it clearer,
more useful, and better organized.

Include:
1. What is already good
2. What needs improvement
3. Specific suggestions
4. An improved version of the note

Use ${language}.

Note:
${text.slice(0, 20000)}`;
    } else {
      prompt = `Explain the following content in ${language}.
Use simple language and examples where helpful.

Content:
${text.slice(0, 20000)}`;
    }

    const result = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Gemini Explain Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Generate code documentation
const generateDocs = async (req, res) => {
  try {
    const { code, language = "JavaScript" } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    const result = await generateAIResponse(
      `Generate clear technical documentation for this ${language} code.

Include:
1. Purpose of the code
2. Functions and their responsibilities
3. Parameters and return values
4. Important logic
5. Example usage

Code:
${code.slice(0, 20000)}`
    );

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Gemini Docs Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Generate project README
const generateReadme = async (req, res) => {
  try {
    const {
      projectName,
      description,
      code = "",
    } = req.body;

    if (!projectName || !description) {
      return res.status(400).json({
        success: false,
        message: "Project name and description are required",
      });
    }

    const result = await generateAIResponse(
      `Create a professional GitHub README.md for this project.

Project Name: ${projectName}
Description: ${description}

Code or additional project information:
${code.slice(0, 20000)}

Include:
1. Project title
2. Overview
3. Features
4. Technologies Used
5. Installation Steps
6. Usage
7. Future Improvements

Return Markdown content only.
Do not invent technologies or features that are not provided.`
    );

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Gemini README Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  explainContent,
  generateDocs,
  generateReadme,
};
