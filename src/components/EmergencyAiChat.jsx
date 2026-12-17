import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  HeartPulse,
  KeyRound,
  PhoneCall,
  RotateCcw,
  Send,
  Siren,
  Sparkles,
  X,
} from 'lucide-react';
import { useHealthStore } from '../hooks/useHealthStore';
import { generateHealthAssistantReply } from '../utils/aiProvider';
import { EMERGENCY_QUICK_PROMPTS, getFirstAidGuidance } from '../utils/firstAidAi';

const SESSION_KEY_STORAGE = 'vitality_session_gemini_key';

const WELCOME_BY_LANG = {
  en: {
    greeting:
      'Hello! I am Vitality 24×7 AI Assistant. Ask me about symptoms for quick primary remedies (e.g. fever, cold, stomach upset), emergency first aid, or how to navigate Vitality (book a doctor, find nearest hospitals, blood donors, or medical aid).',
    placeholder: 'Ask a symptom or how to use Vitality (e.g. "I have fever")...',
  },
  hi: {
    greeting:
      'नमस्ते! मैं Vitality 24×7 AI सहायक हूँ। आप मुझसे बुखार, सर्दी, पेट दर्द के प्राथमिक उपाय, आपातकालीन प्राथमिक उपचार या वेबसाइट पर डॉक्टर/अस्पताल/रक्तदाता खोजने के बारे में पूछ सकते हैं।',
    placeholder: 'लक्षण या मदद लिखें (जैसे "मुझे बुखार है", "डॉक्टर बुक करें")...',
  },
  mr: {
    greeting:
      'नमस्कार! मी Vitality 24×7 AI सहाय्यक आहे. तुम्ही मला ताप, सर्दी, पोटदुखीचे प्राथमिक उपाय, तातडीचा प्रथमोपचार किंवा वेबसाइटवर डॉक्टर/रुग्णालय/रक्तदाता कसे शोधायचे ते विचारू शकता.',
    placeholder: 'लक्षणे किंवा मदत लिहा (उदा. "मला ताप आहे", "डॉक्टर बुक करा")...',
  },
};

export default function EmergencyAiChat() {
  const {
    roleView,
    language,
    aiChatOpen,
    setAiChatOpen,
    aiInitialQuery,
    setAiInitialQuery,
    setEmergencyModalOpen,
    navigate,
    tr,
  } = useHealthStore();

  const safeLang = ['en', 'hi', 'mr'].includes(language) ? language : 'en';

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      type: 'welcome',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [keyDrawerOpen, setKeyDrawerOpen] = useState(false);
  const [sessionApiKey, setSessionApiKey] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });
  const scrollRef = useRef(null);

  const hasConfiguredKey = Boolean(sessionApiKey.trim() || import.meta.env.VITE_GEMINI_API_KEY);

  const handleSaveSessionKey = (nextVal) => {
    setSessionApiKey(nextVal);
    try {
      if (nextVal.trim()) {
        window.sessionStorage.setItem(SESSION_KEY_STORAGE, nextVal.trim());
      } else {
        window.sessionStorage.removeItem(SESSION_KEY_STORAGE);
      }
    } catch {
      // Ignore sessionStorage errors
    }
  };

  const sendQuery = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: nowTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const guidance = await generateHealthAssistantReply(text, safeLang, sessionApiKey);
    const aiMsg = {
      id: `a-${Date.now()}`,
      sender: 'ai',
      type: 'guidance',
      guidance,
      queryText: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setTyping(false);
  };

  useEffect(() => {
    if (aiChatOpen && aiInitialQuery) {
      const q = aiInitialQuery;
      setAiInitialQuery('');
      sendQuery(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiChatOpen, aiInitialQuery]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, aiChatOpen]);

  if (roleView === 'doctor') return null;

  const handleReset = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        type: 'welcome',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setInput('');
    setTyping(false);
  };

  const handleNavigateSite = (page, params = {}) => {
    setAiChatOpen(false);
    navigate(page, params);
  };

  const handleTriggerSos = () => {
    setAiChatOpen(false);
    setEmergencyModalOpen(true);
  };

  return (
    <>
      {/* Floating 24x7 Launcher Pill */}
      {!aiChatOpen && (
        <button
          type="button"
          onClick={() => setAiChatOpen(true)}
          aria-label={tr('Open 24×7 First-Aid AI Assistant')}
          className="fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-2xl border border-teal-400/60 bg-gradient-to-r from-[#0B5ED7] to-[#0D9488] px-4 py-3 text-left text-white shadow-xl transition hover:scale-[1.02] hover:shadow-2xl focus:outline-none"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <HeartPulse className="h-5 w-5 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0D9488]" />
            </span>
          </span>
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-teal-100 uppercase">
              <Clock className="h-3 w-3" />
              <span>{tr('24×7 Active · Patient Aid')}</span>
            </div>
            <div className="font-display text-sm font-extrabold">
              {tr('AI First-Aid Chat')}
            </div>
          </div>
        </button>
      )}

      {/* Expandable 24x7 First-Aid AI Chat Panel */}
      {aiChatOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={tr('24×7 Emergency First-Aid AI Chat')}
          className="glass-panel fixed right-4 bottom-4 z-50 flex max-h-[84vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border-teal-300/70 shadow-2xl sm:right-5 sm:bottom-5 sm:w-[440px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#0B5ED7] to-[#0D9488] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-extrabold">
                    {tr('Vitality 24×7 First-Aid AI')}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-100 ring-1 ring-emerald-300/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    24×7
                  </span>
                </div>
                <p className="text-[11px] text-blue-100">
                  {tr('Temporary relief before hospital arrival')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setKeyDrawerOpen((v) => !v)}
                title={tr('Live AI API Key (Session Only)')}
                aria-label={tr('Live AI API Key (Session Only)')}
                className={`rounded-xl p-2 text-white transition ${
                  hasConfiguredKey
                    ? 'bg-emerald-400/30 ring-1 ring-emerald-200/70 hover:bg-emerald-400/40'
                    : 'bg-white/15 hover:bg-white/25'
                }`}
              >
                <KeyRound className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                title={tr('New Chat')}
                aria-label={tr('New Chat')}
                className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAiChatOpen(false)}
                title="Close"
                aria-label="Close AI chat"
                className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Optional Session-Only Live AI Key Drawer */}
          {keyDrawerOpen && (
            <div className="border-b border-slate-200/70 bg-slate-50/90 px-3.5 py-2.5 text-[11px] dark:border-slate-700/70 dark:bg-slate-900/80">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1 font-bold text-slate-800 dark:text-slate-100">
                  <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
                  {tr('Live Gemini Key (Browser Session Only)')}
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  {hasConfiguredKey ? tr('Key Loaded') : tr('Using Local 24×7 Engine')}
                </span>
              </div>
              <div className="mt-1.5 flex gap-1.5">
                <input
                  type="password"
                  value={sessionApiKey}
                  onChange={(e) => handleSaveSessionKey(e.target.value)}
                  placeholder="Paste API key (stored in session only, never uploaded)"
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] outline-none focus:border-[#0B5ED7] dark:border-slate-700 dark:bg-slate-800"
                />
                {sessionApiKey && (
                  <button
                    type="button"
                    onClick={() => handleSaveSessionKey('')}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                {tr('Auto-falls back to built-in 24×7 health engine if API fails or is offline.')}
              </p>
            </div>
          )}

          {/* Safety Disclaimer & Direct SOS Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-red-200/70 bg-red-50/90 px-3.5 py-2 text-[11px] text-red-900 dark:border-red-900/50 dark:bg-red-950/60 dark:text-red-200">
            <span className="flex items-center gap-1.5 font-semibold">
              <PhoneCall className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" />
              {tr('Demo First-Aid AI · Call 108 / 112 in emergencies')}
            </span>
            <button
              type="button"
              onClick={handleTriggerSos}
              className="shrink-0 rounded-lg bg-red-600 px-2.5 py-1 text-[10px] font-extrabold text-white transition hover:bg-red-700"
            >
              SOS
            </button>
          </div>

          {/* Quick Condition Chips */}
          <div className="border-b border-slate-200/70 px-3 py-2.5 dark:border-slate-700/60">
            <p className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              {tr('Quick Health & Site Topics')}
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {EMERGENCY_QUICK_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => sendQuery(item.label[safeLang] || item.query)}
                  className="glass-card shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:border-[#0B5ED7] hover:text-[#0B5ED7]"
                >
                  {item.label[safeLang] || item.label.en}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((msg) => {
              if (msg.sender === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#0B5ED7] px-3.5 py-2.5 text-xs font-medium text-white shadow-sm">
                      <p>{msg.text}</p>
                      <span className="mt-1 block text-right text-[10px] text-blue-100/80">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              }

              if (msg.type === 'welcome') {
                return (
                  <div key={msg.id} className="flex items-start gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200 dark:bg-teal-950/60 dark:ring-teal-800">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="glass-card max-w-[88%] rounded-2xl rounded-tl-sm p-3 text-xs leading-relaxed text-slate-700">
                      <p>{WELCOME_BY_LANG[safeLang].greeting}</p>
                      <span className="mt-1.5 block text-[10px] text-slate-400">{msg.time}</span>
                    </div>
                  </div>
                );
              }

              const g =
                msg.guidance?.source === 'live'
                  ? msg.guidance
                  : msg.queryText
                    ? { ...getFirstAidGuidance(msg.queryText, safeLang), source: msg.guidance?.source || 'local' }
                    : msg.guidance;

              const badgeStyle =
                g.severity === 'critical'
                  ? 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800'
                  : g.severity === 'urgent'
                    ? 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800'
                    : g.severity === 'primary'
                      ? 'bg-teal-50 text-[#0D9488] ring-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-800'
                      : 'bg-blue-50 text-[#0B5ED7] ring-blue-200 dark:bg-blue-950/60 dark:text-sky-300 dark:ring-blue-800';

              const showProminentSos = g.severity === 'critical' || g.severity === 'urgent';

              return (
                <div key={msg.id} className="flex items-start gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200 dark:bg-teal-950/60 dark:ring-teal-800">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="glass-card w-full max-w-[90%] space-y-2.5 rounded-2xl rounded-tl-sm p-3.5 text-xs">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ring-1 ${badgeStyle}`}
                        >
                          {g.severityText}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          {g.source === 'live' ? tr('Live Gemini AI') : tr('24×7 Care Engine')}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-sm font-extrabold text-slate-900">
                        {g.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-700">{g.reply}</p>
                    </div>

                    {/* Primary Remedies / First-Aid Steps */}
                    {g.steps?.length > 0 && (
                      <div className="glass-inset rounded-xl p-2.5">
                        <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold text-[#0D9488]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {g.severity === 'primary'
                            ? tr('Primary Advice & Care Steps')
                            : g.severity === 'guide'
                              ? tr('How I Can Help')
                              : tr('Immediate Steps Before Hospital')}
                        </p>
                        <ol className="list-decimal space-y-1.5 pl-4 text-[11px] leading-relaxed text-slate-700">
                          {g.steps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Do Not Warnings */}
                    {g.doNot?.length > 0 && (
                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 p-2.5 text-[11px] text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                        <p className="mb-1 flex items-center gap-1 font-extrabold">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                          {tr('Important Warnings (Do NOT)')}
                        </p>
                        <ul className="list-disc space-y-1 pl-4">
                          {g.doNot.map((warn, idx) => (
                            <li key={idx}>{warn}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Direct Website Navigation & SOS Actions */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {showProminentSos && (
                        <button
                          type="button"
                          onClick={handleTriggerSos}
                          className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white transition hover:bg-red-700"
                        >
                          <Siren className="h-3 w-3" />
                          {tr('Trigger SOS Now')}
                        </button>
                      )}
                      {g.navLinks?.map((link) => (
                        <button
                          key={link.page}
                          type="button"
                          onClick={() => handleNavigateSite(link.page, link.params)}
                          className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                            link.kind === 'primary'
                              ? 'bg-[#0B5ED7] text-white hover:bg-[#094BB0]'
                              : 'border border-slate-200 bg-white/90 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
                          }`}
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {typing && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200">
                  <Bot className="h-4 w-4 animate-pulse" />
                </div>
                <span className="glass-card rounded-2xl px-3 py-2 text-[11px] font-semibold">
                  {tr('Analyzing symptoms for first aid...')}
                </span>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200/70 p-3 dark:border-slate-700/60"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={WELCOME_BY_LANG[safeLang].placeholder}
              className="flex-1 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-xs outline-none focus:border-[#0B5ED7]"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label={tr('Send message')}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B5ED7] text-white shadow-sm transition hover:bg-[#094BB0] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
