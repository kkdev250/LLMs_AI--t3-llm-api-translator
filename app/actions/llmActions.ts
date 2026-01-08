"use server";

import OpenAI from 'openai';

const token = process.env.OPENAI_API_KEY;
const endpoint = process.env.LLM_ENDPOINT || 'https://api.openai.com/v1';
const model = process.env.LLM_MODEL || 'openai/gpt-4.1-mini';
const client = new OpenAI({ baseURL: endpoint, apiKey: token });
const parameters = {
  temperature: 0.2,
  top_p: 1.0,
}

export async function translateText({ text, targetLanguage }: { text: string; targetLanguage: string; }) {
  const instructions = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
  const response = await client.chat.completions.create({
    messages: [
        { role:"system", content: instructions },
        { role:"user", content: text }
      ],
    model,
    ...parameters,
  });
  // console.log('Full response: ', response);
  console.log('usage:', response.usage);
  return response.choices[0].message.content;
}

export async function* translateTextStream({ text, targetLanguage }: { text: string; targetLanguage: string; }) {
  const instructions = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
    const stream = await client.chat.completions.create({
    messages: [
        { role:"system", content: instructions },
        { role:"user", content: text }
      ],
    model,
    ...parameters,
    stream: true,
  });
  for await (const part of stream) {
    // console.log('Part received: ', part);
    if (part.object === 'chat.completion.chunk') {
      yield part.choices[0].delta.content || '';
    }
  }
}
