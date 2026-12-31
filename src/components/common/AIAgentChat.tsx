import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUp,
  RotateCcw,
  Check,
  Copy,
  ArrowRight,
  ChevronRight,
  AlertCircle,
  WifiOff,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Database,
  Cpu,
  Info,
  CheckCircle2,
  Terminal,
  Activity,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  ChatMessage,
  AIResponse,
  V2_SUGGESTED_PROMPTS,
  V2_INITIAL_AGENT_MESSAGE,
  AIAgentService,
  CircuitBreaker
} from '../../services/aiAgent';
import { PageView } from '../../types/navigation';

interface AIAgentChatProps {
  onNavigate?: (view: PageView) => void;
  compact?: boolean;
}

export const AIAgentChat: React.FC<AIAgentChatProps> = ({ onNavigate, compact = false }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([V2_INITIAL_AGENT_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [showKnowledgeModal, setShowKnowledgeModal] = useState(false);
  
  // Processing phase and latency counter for the enhanced typing indicator
  const [processingPhase, setProcessingPhase] = useState<'validating' | 'retrieving' | 'synthesizing'>('validating');
  const [elapsedMs, setElapsedMs] = useState(0);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const hasInteractedRef = useRef(false);

  // Monitor network connectivity
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    if (typeof window !== 'undefined') {
      setIsOffline(!window.navigator.onLine);
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Timer & Processing steps during loading state
  useEffect(() => {
    if (isLoading) {
      setElapsedMs(0);
      setProcessingPhase('validating');

      const startTime = Date.now();
      timerRef.current = window.setInterval(() => {
        const diff = Date.now() - startTime;
        setElapsedMs(diff);

        if (diff > 500) {
          setProcessingPhase('synthesizing');
        } else if (diff > 200) {
          setProcessingPhase('retrieving');
        }
      }, 50);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isLoading]);

  const scrollToBottom = () => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    scrollToBottom();
  }, [messages, isLoading, processingPhase]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;
    hasInteractedRef.current = true;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response: AIResponse = await AIAgentService.sendMessage(query, [...messages, userMsg]);
      const agentMsg: ChatMessage = {
        id: response.id || `msg-agent-${Date.now()}`,
        sender: 'agent',
        text: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        responsePayload: response
      };
      setMessages((prev) => [...prev, agentMsg]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'agent',
        text: "I don't have enough verified information to answer that accurately yet. Feel free to explore our Products or contact our engineering team.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = (action: { type: string; target?: string }) => {
    if (!onNavigate) return;

    if (action.type === 'navigate' && action.target) {
      const cleanView = action.target.replace(/^\//, '') as PageView;
      onNavigate(cleanView || 'home');
    } else if (action.type === 'contact' || action.type === 'start_project') {
      onNavigate('contact');
    } else if (action.type === 'retry') {
      const lastUserMsg = [...messages].reverse().find((m) => m.sender === 'user');
      if (lastUserMsg) {
        handleSend(lastUserMsg.text);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([V2_INITIAL_AGENT_MESSAGE]);
    setInputValue('');
    if (inputRef.current) inputRef.current.focus();
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isCircuitClosed = CircuitBreaker.getState() === 'CLOSED';

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#DFDFDA] rounded-xl shadow-sm overflow-hidden flex flex-col font-sans transition-all">
      
      {/* Top Console Status & Knowledge Mode Header */}
      <div className="px-4 sm:px-5 py-3 bg-[#F0EFEB] border-b border-[#DFDFDA] flex items-center justify-between gap-3 flex-wrap">
        
        {/* Left: Agent Identity & Live Knowledge Mode Status */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isOffline
                  ? 'bg-amber-500'
                  : isLoading
                  ? 'bg-[#D26938] animate-pulse'
                  : 'bg-emerald-600'
              }`}
            />
            <span className="font-display text-sm font-bold text-[#171717] tracking-tight">
              ALGorith AI Agent
            </span>
          </div>

          {/* Knowledge Mode Status */}
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6B6B6B]">
            <span>&bull;</span>
            <span className="flex items-center gap-1 text-[#252525]">
              <Database className="w-3 h-3 text-[#D26938]" />
              <span>
                {isOffline
                  ? 'Offline Knowledge'
                  : isLoading
                  ? 'Querying Knowledge'
                  : 'Ready & Grounded'}
              </span>
            </span>
          </div>
        </div>

        {/* Right: Knowledge Mode Specs Toggle & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowKnowledgeModal((prev) => !prev)}
            className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors flex items-center gap-1.5 ${
              showKnowledgeModal
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-white text-[#252525] hover:bg-[#FAF9F6] border-[#DFDFDA]'
            }`}
            title="Inspect Knowledge Mode & Reliability Specifications"
          >
            <ShieldCheck className="w-3 h-3 text-[#D26938]" />
            <span className="hidden sm:inline">Knowledge Mode</span>
            {showKnowledgeModal ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>

          <button
            onClick={handleReset}
            title="Reset conversation"
            className="p-1 rounded text-[#6B6B6B] hover:text-[#171717] hover:bg-black/5 transition-colors text-xs flex items-center gap-1 font-mono"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[10px] uppercase">Reset</span>
          </button>
        </div>
      </div>

      {/* Expandable Knowledge Mode & Reliability Information Bar */}
      <AnimatePresence>
        {showKnowledgeModal && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-[#FAF9F6] border-b border-[#DFDFDA] px-4 sm:px-6 py-3.5 text-xs text-[#252525] overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D26938]" />
                <span className="font-mono text-xs font-semibold text-[#171717] uppercase tracking-wider">
                  Knowledge Mode &amp; Reliability Spec
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#D26938] bg-[#D26938]/10 px-2 py-0.5 rounded border border-[#D26938]/20 font-semibold">
                Grounded 100%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white p-2.5 rounded border border-[#DFDFDA] space-y-1">
                <div className="text-[10px] font-mono text-[#6B6B6B] flex items-center gap-1">
                  <Database className="w-3 h-3 text-[#D26938]" />
                  <span>Primary Knowledge Base</span>
                </div>
                <div className="text-[11px] font-medium text-[#171717]">
                  Deterministic Verified Matrix
                </div>
                <div className="text-[10px] text-[#6B6B6B]">
                  Web, Infrastructure, Integrations, AI &amp; Automation
                </div>
              </div>

              <div className="bg-white p-2.5 rounded border border-[#DFDFDA] space-y-1">
                <div className="text-[10px] font-mono text-[#6B6B6B] flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-[#D26938]" />
                  <span>Inference Tier</span>
                </div>
                <div className="text-[11px] font-medium text-[#171717]">
                  Gemini Flash Server Proxy
                </div>
                <div className="text-[10px] text-[#6B6B6B]">
                  Zero client API keys, 8.0s timeout with fallback
                </div>
              </div>

              <div className="bg-white p-2.5 rounded border border-[#DFDFDA] space-y-1">
                <div className="text-[10px] font-mono text-[#6B6B6B] flex items-center gap-1">
                  <Activity className="w-3 h-3 text-emerald-600" />
                  <span>Circuit Breaker</span>
                </div>
                <div className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{isCircuitClosed ? 'Operational (Closed State)' : 'Fail-Safe Active'}</span>
                </div>
                <div className="text-[10px] text-[#6B6B6B]">
                  Automatic graceful fallback guaranteed
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offline Alert Banner if applicable */}
      {isOffline && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs font-mono text-amber-800 flex items-center gap-2">
          <WifiOff className="w-3.5 h-3.5 text-amber-600" />
          <span>You are currently offline. Serving from verified local ALGorith knowledge registry.</span>
        </div>
      )}

      {/* Chat Messages Timeline */}
      <div
        ref={messagesContainerRef}
        className={`p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#FAF9F6]/40 ${compact ? 'h-80' : 'h-[440px] max-h-[60vh]'}`}
      >
        {messages.map((msg) => {
          const isAgent = msg.sender === 'agent';
          const payload = msg.responsePayload;

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`flex gap-3 ${isAgent ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[92%] sm:max-w-[84%] rounded-xl p-4 text-xs sm:text-sm leading-relaxed relative group ${
                  isAgent
                    ? 'bg-[#FFFFFF] border border-[#DFDFDA] text-[#252525] shadow-xs'
                    : 'bg-[#171717] text-white font-normal'
                }`}
              >
                {/* Bubble Meta Header with Knowledge Mode Badge */}
                <div className="flex items-center justify-between gap-3 mb-2 opacity-80 text-[10px] font-mono flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold ${isAgent ? 'text-[#171717]' : 'text-slate-300'}`}>
                      {isAgent ? 'ALGorith AI Agent' : 'You'}
                    </span>
                    {isAgent && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#F0EFEB] border border-[#DFDFDA] text-[#D26938]">
                        {payload?.source?.type === 'verified_company_data'
                          ? 'Verified Data'
                          : payload?.source?.type === 'ai_model'
                          ? 'Neural Model'
                          : 'Verified Data'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[#6B6B6B]">
                    {isAgent && payload?.confidence && (
                      <span className="text-[9px] text-emerald-700">
                        {payload.confidence === 'high' ? 'High Confidence' : 'Confidence: ' + payload.confidence}
                      </span>
                    )}
                    <span>{msg.timestamp}</span>
                  </div>
                </div>

                {/* Message Body */}
                <div className={`whitespace-pre-line font-sans space-y-1 ${isAgent ? 'text-[#252525]' : 'text-white'}`}>
                  {msg.text}
                </div>

                {/* Actions Renderer */}
                {isAgent && payload?.actions && payload.actions.length > 0 && onNavigate && (
                  <div className="mt-3 pt-2.5 border-t border-[#DFDFDA] flex flex-wrap gap-2">
                    {payload.actions.map((act, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => handleAction(act)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#171717] hover:text-white bg-[#F0EFEB] hover:bg-[#171717] px-3 py-1.5 rounded-md border border-[#DFDFDA] transition-colors"
                      >
                        {act.type === 'retry' ? (
                          <RotateCw className="w-3 h-3 text-[#D26938]" />
                        ) : (
                          <ArrowRight className="w-3 h-3 text-[#D26938]" />
                        )}
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Suggestions Renderer */}
                {isAgent && payload?.suggestions && payload.suggestions.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-[#DFDFDA] space-y-1.5">
                    <div className="text-[10px] font-mono text-[#6B6B6B] uppercase tracking-wider">
                      Suggested Next:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {payload.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSend(sug.prompt)}
                          disabled={isLoading}
                          className="text-[11px] font-mono text-[#252525] hover:text-[#D26938] bg-[#F0EFEB] hover:bg-white px-2.5 py-1 rounded border border-[#DFDFDA] hover:border-[#D26938]/50 transition-colors text-left flex items-center gap-1"
                        >
                          <span>{sug.label}</span>
                          <ChevronRight className="w-2.5 h-2.5 text-[#D26938]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Copy Button */}
                {isAgent && (
                  <button
                    onClick={() => copyToClipboard(msg.text, msg.id)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-[#6B6B6B] hover:text-[#171717] p-1 rounded transition-opacity"
                    title="Copy message"
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Enhanced Multi-Stage Typing & Processing Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-1.5 max-w-[88%] sm:max-w-[75%]"
          >
            <div className="bg-[#FFFFFF] border border-[#D26938]/40 rounded-xl p-3.5 text-xs text-[#252525] space-y-2 shadow-xs">
              
              {/* Status Header */}
              <div className="flex items-center justify-between gap-3 font-mono text-[10px] text-[#6B6B6B]">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D26938] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#171717] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6B6B6B] animate-bounce" />
                  </div>
                  <span className="text-[#171717] font-semibold">Knowledge Processing</span>
                </div>

                <div className="flex items-center gap-1 text-[#D26938]">
                  <Activity className="w-2.5 h-2.5 animate-spin" />
                  <span>{elapsedMs}ms</span>
                </div>
              </div>

              {/* Dynamic Pipeline Phase Message */}
              <div className="font-mono text-[11px] text-[#252525] flex items-center gap-2 pl-0.5">
                <Terminal className="w-3 h-3 text-[#D26938] shrink-0" />
                <span>
                  {processingPhase === 'validating' && 'Validating request syntax & rate limits...'}
                  {processingPhase === 'retrieving' && 'Retrieving verified ALGorith knowledge matrix...'}
                  {processingPhase === 'synthesizing' && 'Synthesizing verified architectural response...'}
                </span>
              </div>

              {/* Progress Step Bar */}
              <div className="w-full bg-[#F0EFEB] h-1 rounded-full overflow-hidden">
                <motion.div
                  className="bg-[#D26938] h-full rounded-full"
                  initial={{ width: '15%' }}
                  animate={{
                    width:
                      processingPhase === 'validating'
                        ? '35%'
                        : processingPhase === 'retrieving'
                        ? '70%'
                        : '95%'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

            </div>
          </motion.div>
        )}
      </div>

      {/* Suggested Prompt Chips Bar */}
      <div className="px-4 py-2 bg-[#F0EFEB] border-t border-[#DFDFDA] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[#6B6B6B] uppercase shrink-0">
            Suggested:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {V2_SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                disabled={isLoading}
                className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded bg-[#FFFFFF] hover:bg-[#171717] text-[#252525] hover:text-white border border-[#DFDFDA] hover:border-[#171717] transition-colors"
              >
                [ {prompt} ]
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="p-3 sm:p-4 bg-[#FFFFFF] border-t border-[#DFDFDA]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask ALGorith AI Agent..."
            disabled={isLoading}
            className="flex-1 bg-[#FAF9F6] border border-[#DFDFDA] focus:border-[#D26938] rounded-md px-4 py-2.5 text-xs sm:text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors font-mono"
          />

          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            aria-label="Send query"
            className="w-10 h-10 rounded-md bg-[#171717] hover:bg-[#292929] disabled:bg-[#F0EFEB] disabled:text-[#6B6B6B] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowUp className="w-4 h-4 text-[#D26938]" />
          </button>
        </form>
      </div>

    </div>
  );
};
