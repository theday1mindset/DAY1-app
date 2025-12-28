
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, Shield } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '../types';
import { createChatSession, sendMessageToCoach } from '../services/geminiService';
import { Chat, GenerateContentResponse } from '@google/genai';

export const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session on component mount
  useEffect(() => {
    // Initial session creation. The API key is injected via environment variables.
    const session = createChatSession();
    setChatSession(session);

    // Initial Greeting to calibrate the superhero mindset
    setMessages([
      {
        id: 'init',
        role: 'model',
        text: "Ready to attack the day? I'm **Coach DAY1**. Let's get your mindset calibrated. First and most importantly: **How is your self-talk today?** (The conversation in your head determines your altitude!)",
        timestamp: Date.now(),
      },
    ]);
  }, []);

  // Auto-scroll to bottom whenever messages are updated
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Placeholder for the model's streaming turn
    const responseId = (Date.now() + 1).toString();
    setMessages((prev) => [
        ...prev,
        { id: responseId, role: 'model', text: '', timestamp: Date.now(), isTyping: true }
    ]);

    try {
      const result = await sendMessageToCoach(chatSession, userMsg.text);
      
      let fullText = '';

      // Stream the response from the Gemini model
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        // Correctly use the .text property as a getter, not a function
        const text = c.text;
        if (text) {
            fullText += text;
            setMessages((prev) => 
                prev.map(msg => 
                    msg.id === responseId 
                    ? { ...msg, text: fullText, isTyping: false } 
                    : msg
                )
            );
        }
      }

    } catch (error) {
      console.error("Chat session error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'model',
          text: "Communication uplink disrupted. Please reconnect and report situation again.",
          timestamp: Date.now(),
        },
      ]);
       setMessages(prev => prev.filter(msg => msg.id !== responseId));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Shield className="text-white" size={20} />
          </div>
          <div>
            <h3 className="font-bold">Coach DAY1</h3>
            <div className="flex items-center text-xs text-orange-200 font-medium">
               <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
               Live Uplink
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            <Bot size={12} className="mr-1 text-slate-400" />
            AI Mentor
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50 scrollbar-hide">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm ${
                msg.role === 'user' ? 'bg-slate-200' : 'bg-orange-100'
              }`}>
                {msg.role === 'user' ? <User size={16} className="text-slate-600" /> : <Bot size={16} className="text-orange-600" />}
              </div>

              {/* Bubble */}
              <div
                className={`p-5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-slate-900 text-white rounded-tr-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                }`}
              >
                {msg.role === 'model' ? (
                    <div className="prose prose-sm max-w-none prose-headings:font-bold prose-strong:text-orange-600 prose-a:text-orange-600">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                        {msg.isTyping && <span className="inline-block w-1.5 h-4 ml-1 bg-orange-400 animate-pulse align-middle"></span>}
                    </div>
                ) : (
                    msg.text
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Report situation..."
            disabled={isLoading}
            className="w-full pl-5 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all placeholder-slate-400 font-medium"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`absolute right-2 p-2.5 rounded-lg transition-all ${
                isLoading || !input.trim() 
                ? 'text-slate-300 bg-transparent' 
                : 'bg-orange-600 text-white hover:bg-orange-700 shadow-md transform hover:scale-105'
            }`}
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};
