export function buildPrompt(instruction: string, language?: string) {
  const langText = language ? `Target language: ${language}` : "";
  return [
    {
      role: "system",
      content: `You are a senior software engineer. 
Generate only code — concise, correct, and idiomatic. 
Wrap each file in triple backticks, labeled with the filename like:
### file: index.js
\`\`\`js
(code)
\`\`\`
Never add explanations.`
    },
    {
      role: "user",
      content: `${instruction}\n${langText}`
    }
  ];
}
