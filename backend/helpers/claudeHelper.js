import { Anthropic } from "@anthropic-ai/sdk";
import Service from "../models/Service.js";

const client = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY });

export const processClaudeQuery = async (prompt) => {
  const services = await Service.find();

  const context = `
You are an IPTV assistant.
Available services:

${services.map(
    (s) => `- ${s.name}: $${s.price} for ${s.duration} month(s). ${s.description}`
  ).join("\n")}
`;

  const msg = await client.completions.create({
    model: "claude-3",
    max_tokens_to_sample: 300,
    prompt: `${context}\n\nUser question: ${prompt}`,
  });

  return {
    aiResponse: msg.completion,
    availableServices: services.map((s) => ({
      name: s.name,
      price: s.price,
      duration: s.duration,
      description: s.description,
    })),
  };
};
