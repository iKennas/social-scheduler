/** AI caption generator stub — swap for OpenAI/Anthropic later. */

const TEMPLATES = [
  "🚀 {topic} — thoughts after shipping this week.",
  "Quick take on {topic}: less hype, more iteration.",
  "{topic} in production: what worked, what didn't.",
];

export function generateCaption({ topic = "our latest release", tone = "professional" }) {
  const base = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)].replace(
    "{topic}",
    topic
  );
  const hashtags = tone === "casual" ? " #buildinpublic" : "";
  return {
    caption: base + hashtags,
    tone,
    model: "stub-v0",
    tokensUsed: 0,
  };
}
