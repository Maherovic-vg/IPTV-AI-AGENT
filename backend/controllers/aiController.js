import { processClaudeQuery } from "../helpers/claudeHelper.js";

export const handleAIChat = async (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "Message is required." });

  try {
    const result = await processClaudeQuery(message);
    res.json(result);
  } catch (err) {
    console.error("AI Chat Error:", err);
    res.status(500).json({ error: "Failed to process AI request." });
  }
};
