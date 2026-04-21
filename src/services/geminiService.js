import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  analysisFallback,
  buildEntryAnalysisPrompt,
  buildThoughtReframePrompt,
  parseGeminiJson,
} from '@/utils/analysis';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const client = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const modelName = 'gemini-2.5-flash';

async function runPrompt(prompt) {
  if (!client) {
    return analysisFallback;
  }

  try {
    const model = client.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return parseGeminiJson(text);
  } catch {
    return analysisFallback;
  }
}

export async function analyzeJournalEntry(entry) {
  return runPrompt(buildEntryAnalysisPrompt(entry));
}

export async function analyzeThought(thought) {
  return runPrompt(buildThoughtReframePrompt(thought));
}
