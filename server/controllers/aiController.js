import catchAsync from '../utils/catchAsync.js';
import { generateOpenAIResponse } from '../config/openai.js';

export const generateIdeas = catchAsync(async (req, res) => {
  const { topic, audience = 'general readers', tone = 'professional' } = req.body;
  const prompt = `Generate 5 blog post ideas for the topic "${topic}" for ${audience} in a ${tone} tone. Return a concise numbered list with strong SEO intent.`;
  const response = await generateOpenAIResponse(prompt, `1. ${topic} trends and strategies\n2. Best practices for ${topic}\n3. How to improve ${topic} outcomes\n4. Beginner guide to ${topic}\n5. Advanced ${topic} tactics`);
  res.status(200).json({ status: 'success', data: { ideas: response } });
});

export const generateSeo = catchAsync(async (req, res) => {
  const { title, content } = req.body;
  const prompt = `Create SEO metadata for a blog post titled "${title}" using the content below. Return JSON with seoTitle and seoDescription only. Content: ${content}`;
  const response = await generateOpenAIResponse(prompt, JSON.stringify({ seoTitle: title, seoDescription: content?.slice(0, 155) || '' }));
  let parsed = {};
  try {
    parsed = JSON.parse(response);
  } catch {
    parsed = {
      seoTitle: title,
      seoDescription: content?.slice(0, 155) || response
    };
  }
  res.status(200).json({ status: 'success', data: parsed });
});
