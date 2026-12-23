import { useRef, useState } from "react";
import { Mic, MicOff, Send, Sparkles, Volume2, VolumeX } from "lucide-react";
import { AppData } from "../types";
import { AiExecutors, processOfflineAiCommand } from "../utils/aiAgent";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

interface AiAssistantPanelProps {
  data: AppData;
  executors: AiExecutors;
  compact?: boolean;
}

export function AiAssistantPanel({ data, executors, compact = false }: AiAssistantPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm your offline TaskOra AI agent. Tell me to create tasks, schedule events, log expenses, add water intake, set reminders, or summarize your day.",
    },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(data.settings.ai_tts === "true");
  const listRef = useRef<HTMLDivElement>(null);

  const speak = (text: string) => {
    if (!ttsEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utter);
  };

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const result = await processOfflineAiCommand(trimmed, data, executors);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: result.reply,
    };
    setMessages((prev) => [...prev, botMsg]);
    speak(result.reply);
    setTimeout(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }, 30);
  };

  const toggleVoiceInput = () => {
    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: "assistant",
          text: "Voice recognition is unavailable in this system webview—you can type commands directly below.",
        },
      ]);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRec as any)();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    setListening(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        sendPrompt(transcript);
      }
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return (
    <div className={`flex flex-col h-full ${compact ? "p-3" : "p-6"} gap-4 overflow-hidden`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[16px] font-semibold">TaskOra AI Assistant</h2>
            <p className="text-[11.5px] text-zinc-400">Offline Local Command &amp; Voice Engine</p>
          </div>
        </div>
        <button
          onClick={() => setTtsEnabled((v) => !v)}
          title="Toggle voice responses"
          className="neu-btn p-2 rounded-xl text-zinc-300 hover:text-orange-400 cursor-pointer"
        >
          {ttsEnabled ? <Volume2 className="w-4 h-4 text-orange-400" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Sample Chips */}
      <div className="flex flex-wrap gap-1.5">
        {[
          "What are my pending tasks today?",
          "Add 500 ml of water",
          "Add 150 rupees for today's travel expense",
          "Remind me to study tomorrow at 6 AM",
        ].map((chip) => (
          <button
            key={chip}
            onClick={() => sendPrompt(chip)}
            className="text-[11px] px-2.5 py-1 rounded-full neu-inset text-zinc-300 hover:text-orange-400 cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Log */}
      <div ref={listRef} className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[13px] whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white"
                  : "neu-card text-zinc-200"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="neu-inset rounded-2xl px-3.5 py-2 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleVoiceInput}
          title="Voice command"
          className={`p-2 rounded-xl cursor-pointer ${
            listening ? "bg-rose-500/20 text-rose-400 animate-pulse" : "text-zinc-400 hover:text-orange-400"
          }`}
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask TaskOra AI..."
          className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-zinc-500"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-orange-500 text-white hover:bg-orange-400 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
