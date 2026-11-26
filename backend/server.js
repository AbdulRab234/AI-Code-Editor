
const axios = require("axios");

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

// Groq AI setup
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Home route
app.get("/", (req, res) => {
  res.send("AI Code Editor Backend is running!");
});

// AI API
app.post("/api/ai", async (req, res) => {
  try {
    const { prompt, code } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required",
      });
    }

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: `
            You are an expert programming assistant.

            When the user asks to fix or debug code:
            1. Identify all bugs.
            2. Correct the complete code.
            3. Return the complete corrected code inside a code block.
            4. Mention the programming language after the opening backticks.
            5. Explain the changes AFTER the code block.
            6. Never provide only suggestions. Always provide the corrected code.

            Example format:

            Here is the corrected code:

            \`\`\`cpp
            // Complete corrected code here
            \`\`\`    

            Explanation:
         -  Explain what was fixed.
            Keep all answers short and concise.
            Avoid lengthy explanations.
            Show corrected code first, then briefly explain the changes.
        `,
        },
        {
          role: "user",
          content: `
            User question: ${prompt}

            User code:
            ${code || "No code provided"}
          `,
        },
      ],
    });

    res.json({
      Message: response.choices[0].message.content,
    });

  } catch (error) {
    console.error("Groq Error:", error);

    res.status(error.status || 500).json({
      error: "AI response generate nahi ho paya.",
    });
  }
});
// Code Execution API
app.post("/api/run", async (req, res) => {
  try {
    const { code, language_id, stdin } = req.body;

    const response = await axios.post(
      "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
      {
        source_code: code,
        language_id: language_id,
        stdin: stdin,
      }
    );

    res.json(response.data);
  } catch (error) {
  console.log("Judge0 Error:", error.response?.data || error.message);

  res.status(500).json({
    error: error.response?.data || error.message,
  });
}
});

// Start server
app.listen(3000, () => {
  console.log("Backend server running on port 3000");
});
