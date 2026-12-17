import { SPECIALIZATIONS } from '../data/mockData';
import { getFirstAidGuidance } from './firstAidAi';

const VALID_PAGES = [
  'home',
  'services',
  'hospitals',
  'find-doctor',
  'book-appointment',
  'medical-assistance',
  'blood-donation',
  'find-donors',
  'community-support',
  'volunteer-register',
  'user-dashboard',
  'contact',
  'auth',
];

const LANG_NAMES = {
  en: 'English',
  hi: 'Hindi (Devanagari)',
  mr: 'Marathi (Devanagari)',
};

function buildSystemInstruction(lang) {
  const languageLabel = LANG_NAMES[lang] || 'English';
  return `You are Vitality 24x7 Health & Website Assistant for a Healthcare & Human Welfare web app in India.
Respond ONLY in ${languageLabel} with valid JSON (no markdown fences) matching this exact schema:
{
  "title": "short heading",
  "severity": "primary" | "urgent" | "critical" | "guide",
  "severityText": "short uppercase status badge",
  "reply": "warm, direct, helpful answer to what the patient asked",
  "steps": ["practical primary advice or immediate first-aid steps, e.g. drink warm water for fever, 2-5 concise items"],
  "doNot": ["important safety warnings or red flags to watch for, 0-3 items"],
  "specialist": "one exact value from: ${SPECIALIZATIONS.join(', ')} or null",
  "navLinks": [
    { "page": "one exact route from: ${VALID_PAGES.join(', ')}", "label": "short button text in ${languageLabel}", "kind": "primary" | "secondary", "specialization": "optional matching specialty when page is book-appointment" }
  ]
}
Rules:
- Give safe primary home care for mild complaints (e.g. fever -> drink warm water, ORS, rest, lukewarm sponge, monitor temp; cold -> warm salt-water gargle, steam).
- Give immediate stabilization steps for emergencies and advise calling 108/112 or using Emergency SOS.
- Never claim to diagnose definitively or prescribe controlled drugs/antibiotics.
- Include 1 to 3 helpful navLinks to guide the user through the Vitality website.`;
}

function sanitizeAiPayload(parsed, fallbackQuery, lang) {
  const fallback = getFirstAidGuidance(fallbackQuery, lang);
  if (!parsed || typeof parsed !== 'object') return { ...fallback, source: 'local' };

  const allowedSeverity = ['primary', 'urgent', 'critical', 'guide'].includes(parsed.severity)
    ? parsed.severity
    : fallback.severity;

  const specialist = SPECIALIZATIONS.includes(parsed.specialist)
    ? parsed.specialist
    : fallback.specialist;

  const rawLinks = Array.isArray(parsed.navLinks) ? parsed.navLinks : [];
  const navLinks = rawLinks
    .filter((l) => l && VALID_PAGES.includes(l.page) && l.label)
    .slice(0, 3)
    .map((l, idx) => ({
      page: l.page,
      label: String(l.label).slice(0, 48),
      kind: l.kind === 'primary' || idx === 0 ? 'primary' : 'secondary',
      params:
        l.page === 'book-appointment' && SPECIALIZATIONS.includes(l.specialization || specialist)
          ? { specialization: l.specialization || specialist }
          : {},
    }));

  return {
    protocolId: `live-${Date.now()}`,
    severity: allowedSeverity,
    severityText: String(parsed.severityText || fallback.severityText),
    title: String(parsed.title || fallback.title),
    reply: String(parsed.reply || fallback.reply),
    steps: Array.isArray(parsed.steps) ? parsed.steps.map(String).slice(0, 6) : fallback.steps,
    doNot: Array.isArray(parsed.doNot) ? parsed.doNot.map(String).slice(0, 4) : fallback.doNot,
    specialist,
    navLinks: navLinks.length > 0 ? navLinks : fallback.navLinks,
    source: 'live',
  };
}

/**
 * Generates an AI response using a configured API key (from .env.local VITE_GEMINI_API_KEY
 * or session-only browser input). Automatically falls back to the local 24x7 engine
 * if no key is provided or if the remote API call fails/is unauthorized.
 */
export async function generateHealthAssistantReply(userInput, lang = 'en', runtimeApiKey = '') {
  const apiKey = String(runtimeApiKey || import.meta.env.VITE_GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return { ...getFirstAidGuidance(userInput, lang), source: 'local' };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: buildSystemInstruction(lang) }] },
        contents: [{ role: 'user', parts: [{ text: String(userInput || '').trim() }] }],
        generationConfig: {
          temperature: 0.35,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Empty AI candidate response');

    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    return sanitizeAiPayload(parsed, userInput, lang);
  } catch (err) {
    return {
      ...getFirstAidGuidance(userInput, lang),
      source: 'fallback',
      apiNotice: err?.message || 'Fallback active',
    };
  } finally {
    clearTimeout(timeout);
  }
}
