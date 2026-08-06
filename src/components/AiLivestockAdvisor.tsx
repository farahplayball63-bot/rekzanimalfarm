import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Loader2, RefreshCw, Phone } from 'lucide-react';
import { ChatMessage } from '../types';

export const AiLivestockAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Hello! I am REKZ Farm\'s AI Livestock Assistant. How can I assist you with selecting local Ghanaian cattle (White Fulani, Gudali Zebu), Sahelian or Djallonke sheep, animal fattening programs, or scheduling a visit to our 150-acre farm in Mangochonya Agomeda, Shai Osudoku District?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    "What is the best local cow breed for slaughter at a Ghanaian wedding?",
    "How does the REKZ Farm sheep fattening program work?",
    "What is the weight and price range of Sahelian rams for Eid?",
    "How far is REKZ Farm from Accra and can I visit?",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      });

      const data = await res.json();
      const replyText = data.reply || 'Thank you for your question. For immediate assistance, call REKZ Farm at +233 54 466 7933.';

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('AI assistant error:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: 'REKZ Farm Advisor: For instant quotes and animal availability, please reach our sales desk directly at +233 54 466 7933 or +233 55 820 3056.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-advisor" className="py-16 bg-white/60 text-stone-900 border-b border-emerald-900/10 backdrop-blur-md relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-900/10 text-emerald-800 border border-emerald-800/30 px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <span className="font-bold text-amber-700">REKZ FARM</span>
            <span className="text-amber-500/50">•</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span>AI Livestock & Agriculture Expert</span>
          </div>
          <h2 className="font-serif text-3xl font-extrabold text-[#043323]">
            Ask REKZ Farm AI Assistant
          </h2>
          <p className="text-stone-700 text-xs sm:text-sm max-w-xl mx-auto font-medium">
            Get instant expert guidance on selecting local cows, rams, goats, fattening schedules, carcass weight estimates, and farm visits.
          </p>
        </div>

        {/* Chat Window Container */}
        <div className="bg-[#032419]/90 rounded-2xl border border-amber-600/40 shadow-2xl overflow-hidden flex flex-col h-[520px]">
          
          {/* Chat Top Bar */}
          <div className="bg-stone-900 px-5 py-3.5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-900/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-100 flex items-center gap-2">
                  <span>REKZ Farm AI Advisor</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="text-[11px] text-stone-400">Powered by Gemini AI • Shai Osudoku Farm Context</div>
              </div>
            </div>

            <button
              onClick={() =>
                setMessages([
                  {
                    id: 'm1',
                    sender: 'assistant',
                    text: 'Chat reset. How can I help you with REKZ Farm livestock?',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  },
                ])
              }
              className="text-stone-400 hover:text-stone-200 p-1.5 rounded-lg hover:bg-stone-800"
              title="Reset Chat"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-emerald-900 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[82%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-md ${
                    msg.sender === 'user'
                      ? 'bg-amber-500/20 text-stone-100 border border-amber-500/40 rounded-tr-none'
                      : 'bg-stone-900 text-stone-200 border border-stone-800 rounded-tl-none whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                  <div
                    className={`text-[10px] mt-2 opacity-60 text-right ${
                      msg.sender === 'user' ? 'text-amber-300' : 'text-stone-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-emerald-400 text-xs">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>REKZ FARM AI is calculating recommendations...</span>
              </div>
            )}
          </div>

          {/* Recommended Quick Prompts */}
          <div className="px-4 py-2 bg-stone-900/60 border-t border-stone-800/80 overflow-x-auto flex items-center gap-2 scrollbar-none">
            <span className="text-[11px] font-semibold text-amber-400 shrink-0">Try asking:</span>
            {samplePrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="shrink-0 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 text-[11px] px-3 py-1 rounded-full transition-colors truncate max-w-[220px]"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 sm:p-4 bg-stone-900 border-t border-stone-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about White Fulani cows, Sahelian rams, prices..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500"
            />

            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 p-3 rounded-xl transition-all shadow font-bold"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
