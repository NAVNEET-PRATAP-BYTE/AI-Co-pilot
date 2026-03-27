"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/Primitives";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  isProcessing?: boolean;
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      content: "Welcome, Administrator. I am your secure AI Governance Co-Pilot. You can ask me to analyze policies, summarize reports, or draft official communications. How can I assist you today?",
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [fileState, setFileState] = useState<{name: string, text: string} | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setFileState({ name: "Uploading...", text: "Uploading..." });

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setFileState({ name: file.name, text: data.extractedText });
      } else {
        setFileState({ name: "Upload Failed", text: "" });
        setTimeout(() => setFileState(null), 3000);
      }
    } catch (err) {
      setFileState({ name: "Upload Error", text: "" });
      setTimeout(() => setFileState(null), 3000);
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !fileState?.text) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input || "Please review the attached document." };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const payload = {
      messages: [...messages, userMsg],
      documentText: fileState?.text || "",
    };

    // Clear file state after it's injected into the context payload
    setFileState(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      setIsTyping(false);

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      
      if (!reader) {
        throw new Error("Failed to read stream");
      }

      const modelMsgId = (Date.now() + 1).toString();
      let fullResponse = "";

      // Add a placeholder message that we will smoothly append to
      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: "model",
        content: ""
      }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const textChunk = decoder.decode(value, { stream: true });
        fullResponse += textChunk;

        // Update the specific message smoothly as chunks arrive
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId 
            ? { ...msg, content: fullResponse } 
            : msg
        ));
      }
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: "A network error occurred while communicating with the intelligence server."
      }]);
    }
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col bg-surface-container-low rounded-3xl border border-slate-100 overflow-hidden relative shadow-sm">
      
      {/* Chat Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined font-black">robot_2</span>
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0D1B2A]">Governance AI Core</h2>
            <p className="text-xs text-slate-500 font-medium flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
              Secure Socket Connected (Gemini 1.5 Pro)
            </p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] rounded-2xl p-5 ${
              msg.role === "user" 
                ? "bg-primary text-white ml-12 rounded-tr-sm shadow-md" 
                : "bg-white border border-slate-100 text-slate-700 mr-12 rounded-tl-sm shadow-sm"
              }`}>
              {msg.role === "model" && (
                <div className="flex items-center space-x-2 mb-2 pb-2 border-b border-slate-100">
                  <span className="material-symbols-outlined text-[14px] text-primary">local_police</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">AI Co-Pilot</span>
                </div>
              )}
              {/* Parse basic markdown (rough implementation for MVP) */}
              <div 
                className="text-sm font-medium leading-relaxed whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }}
              />
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="bg-white border border-slate-100 rounded-2xl p-5 rounded-tl-sm shadow-sm flex space-x-2">
               <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
               <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-4 border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          {fileState && (
            <div className="mb-3 flex items-center space-x-2 text-xs font-bold text-secondary bg-surface-container py-1.5 px-3 rounded-md w-max">
              <span className="material-symbols-outlined text-[14px]">attach_file</span>
              <span>Attached: {fileState.name} (Ready to send)</span>
              <button onClick={() => setFileState(null)} className="ml-2 hover:text-error">
                 <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>
          )}
          <div className="flex items-center space-x-3 bg-surface-container-low p-2 rounded-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <label className="cursor-pointer p-2 text-slate-400 hover:text-primary transition-colors rounded-xl hover:bg-white flex items-center justify-center">
              <span className="material-symbols-outlined">description</span>
              <input type="file" className="hidden" accept=".pdf,.txt,.md,.csv" onChange={handleFileUpload} />
            </label>
            <input 
              type="text" 
              className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium px-2 placeholder:text-slate-400"
              placeholder="Ask about governance, draft an email, or analyze a policy..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button variant="primary" className="p-3 bg-primary text-white rounded-xl shadow-md" onClick={handleSend} disabled={isTyping || (!input.trim() && !fileState?.text)}>
              <span className="material-symbols-outlined">send</span>
            </Button>
          </div>
          <div className="mt-2 text-center">
             <span className="text-[10px] font-medium text-slate-400">AI responses should be verified against official department records.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
