import OpenAI from 'openai';

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateOpenAIResponse(prompt, fallback = '') {
  if (!client) {
    return fallback || 'OpenAI is not configured. Add OPENAI_API_KEY to enable AI suggestions.';
  }

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are an expert blogging assistant for SEO, editorial planning, and content ideation.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7
  });

  return completion.choices?.[0]?.message?.content?.trim() || fallback;
}

export default client;
