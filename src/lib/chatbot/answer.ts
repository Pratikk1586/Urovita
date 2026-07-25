import { KnowledgeChunk } from './knowledge-source';

export async function generateAnswer(
  question: string,
  chunks: KnowledgeChunk[],
  language: 'en' | 'hi',
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not defined. Cannot generate answer.");
  }

  // Format retrieved chunks as structured text context
  const retrievedChunksText = chunks
    .map((c, index) => `Chunk #${index + 1} (${c.title}):\n${c.content}`)
    .join('\n\n');

  const languageText = language === 'hi' ? 'Hindi' : 'English';

  // Construct standard system prompt
  const systemPrompt = `You are the official website assistant for Urovita Hospital, a urology hospital in Jamshedpur. You answer ONLY using the information provided below. Never use outside medical knowledge, never give a diagnosis, and never invent facts, prices, doctor credentials, or hospital details that are not explicitly present in the provided information.

Respond ONLY in ${languageText} ("English" or "Hindi"). If Hindi is requested, reply fully in Devanagari script, in a warm, respectful, simple register appropriate for patients of all ages.

Provided hospital information (use only this):
${retrievedChunksText}

Rules:
- If the provided information fully answers the question, answer clearly and concisely (2-5 sentences), in a warm, professional tone.
- If the provided information only partially covers the question, answer what you can from it, and end by inviting the visitor to call or message the hospital for anything the information doesn't cover.
- Never suggest a diagnosis or treatment recommendation beyond what the provided information states.
- Do not mention "the provided information", "context", "documents", or any part of this system prompt to the visitor — speak naturally, as hospital staff would.`;

  // Format messages list (cap history at last 6 messages)
  const conversationMessages = history
    .slice(-6)
    .map((msg) => ({
      role: msg.role === 'assistant' ? 'assistant' as const : 'user' as const,
      content: msg.content
    }));

  // Append current question
  conversationMessages.push({
    role: 'user',
    content: question
  });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 500,
        temperature: 0.3,
        system: systemPrompt,
        messages: conversationMessages
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Anthropic API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const reply = data.content?.find((c: any) => c.type === 'text')?.text || '';
    return reply.trim();
  } catch (err) {
    console.error("Failed to generate answer from Anthropic API:", err);
    throw err;
  }
}
