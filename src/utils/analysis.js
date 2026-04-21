import { supportedBiases } from '@/data/constants';

export const analysisFallback = {
  summary:
    'ReflectAI could not generate a structured analysis for this entry. You can still revisit your writing and reflect on the prompts below.',
  emotionalTone: {
    primary: 'Mixed',
    secondary: ['Reflective'],
    intensity: 3,
  },
  detectedBiases: [],
  reframedThought: {
    original: '',
    balanced:
      'Try looking at this situation with patience. Ask what is clearly true, what is assumed, and what a more balanced next step could be.',
  },
  reflectionPrompts: [
    'What part of this situation is based on facts, and what part is interpretation?',
    'If a friend shared this thought, how would you respond to them kindly and honestly?',
    'What is one grounded action you can take next?',
  ],
  encouragement:
    'This reflection is a supportive writing tool, not a diagnosis or mental health assessment.',
};

export function normalizeAnalysis(payload) {
  if (!payload || typeof payload !== 'object') {
    return analysisFallback;
  }

  const rawBiases = Array.isArray(payload.detectedBiases) ? payload.detectedBiases : [];

  return {
    summary: stringOrFallback(payload.summary, analysisFallback.summary),
    emotionalTone: {
      primary: stringOrFallback(payload?.emotionalTone?.primary, 'Mixed'),
      secondary: Array.isArray(payload?.emotionalTone?.secondary)
        ? payload.emotionalTone.secondary.filter(Boolean)
        : [],
      intensity: numberBetween(payload?.emotionalTone?.intensity, 1, 5, 3),
    },
    detectedBiases: rawBiases
      .map((bias) => ({
        name: supportedBiases.includes(bias?.name) ? bias.name : stringOrFallback(bias?.name, 'Unspecified Pattern'),
        description: stringOrFallback(bias?.description, 'A possible thinking pattern worth reflecting on.'),
        evidence: stringOrFallback(bias?.evidence, 'No specific evidence was extracted.'),
        reasoning: stringOrFallback(bias?.reasoning, 'The model did not provide additional reasoning.'),
        confidence: numberBetween(bias?.confidence, 0, 1, 0.4),
      }))
      .slice(0, 5),
    reframedThought: {
      original: stringOrFallback(payload?.reframedThought?.original, ''),
      balanced: stringOrFallback(
        payload?.reframedThought?.balanced,
        analysisFallback.reframedThought.balanced,
      ),
    },
    reflectionPrompts: Array.isArray(payload?.reflectionPrompts)
      ? payload.reflectionPrompts.filter(Boolean).slice(0, 3)
      : analysisFallback.reflectionPrompts,
    encouragement: stringOrFallback(payload?.encouragement, analysisFallback.encouragement),
  };
}

export function parseGeminiJson(text) {
  if (!text) return analysisFallback;

  const cleaned = text.replace(/```json|```/g, '').trim();

  try {
    return normalizeAnalysis(JSON.parse(cleaned));
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace !== -1 && lastBrace !== -1) {
      try {
        const sliced = cleaned.slice(firstBrace, lastBrace + 1);
        return normalizeAnalysis(JSON.parse(sliced));
      } catch {
        return analysisFallback;
      }
    }

    return analysisFallback;
  }
}

export function buildEntryAnalysisPrompt(entry) {
  return `
You are helping inside a reflective journaling web app called ReflectAI.
This is not therapy and not diagnosis. Never claim mental illness or medical conclusions.
Analyze the journal entry in a calm, non-clinical, supportive tone.
Only consider these possible cognitive biases:
${supportedBiases.join(', ')}.

Return only valid JSON using this exact shape:
{
  "summary": "string",
  "emotionalTone": {
    "primary": "string",
    "secondary": ["string"],
    "intensity": 1
  },
  "detectedBiases": [
    {
      "name": "string",
      "description": "string",
      "evidence": "string",
      "reasoning": "string",
      "confidence": 0.0
    }
  ],
  "reframedThought": {
    "original": "string",
    "balanced": "string"
  },
  "reflectionPrompts": ["string", "string", "string"],
  "encouragement": "string"
}

Rules:
- If no strong bias is present, return an empty detectedBiases array.
- Confidence must be between 0 and 1.
- Keep the encouragement short and grounded.
- Do not use words like diagnosis, disorder, patient, treatment, or clinical recommendation.
- Emotional intensity is from 1 to 5.

Journal title: ${entry.title}
Mood selected by user: ${entry.mood}
Tags: ${entry.tags.join(', ') || 'None'}
Journal content:
${entry.content}
`.trim();
}

export function buildThoughtReframePrompt(thought) {
  return `
You are a supportive reflective assistant inside ReflectAI.
This is not therapy and not diagnosis.
Review the thought below and identify one possible cognitive bias only if it reasonably fits.
Only consider these biases: ${supportedBiases.join(', ')}.

Return only valid JSON using this exact shape:
{
  "summary": "string",
  "emotionalTone": {
    "primary": "string",
    "secondary": ["string"],
    "intensity": 1
  },
  "detectedBiases": [
    {
      "name": "string",
      "description": "string",
      "evidence": "string",
      "reasoning": "string",
      "confidence": 0.0
    }
  ],
  "reframedThought": {
    "original": "string",
    "balanced": "string"
  },
  "reflectionPrompts": ["string", "string", "string"],
  "encouragement": "string"
}

Thought:
${thought}
`.trim();
}

function stringOrFallback(value, fallback) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function numberBetween(value, min, max, fallback) {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}
