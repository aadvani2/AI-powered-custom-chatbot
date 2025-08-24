'use client';

import { useState, useRef, useEffect } from 'react';
import { ChatMessage as ChatMessageType, chatbot } from '../lib/chatbot';
import ChatMessage from './ChatMessage';
import { Send, Crown, Sparkles } from 'lucide-react';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage = chatbot.processMessage('hello');
    setMessages([welcomeMessage]);
  }, []);

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = chatbot.processMessage(message);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-royal-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-royal-500 to-royal-600 text-white p-4 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Crown size={24} />
          </div>
          <div>
            <h1 className="text-xl font-royal font-semibold">Royal Lounge</h1>
            <p className="text-royal-100 text-sm">AI Assistant</p>
          </div>
          <div className="ml-auto flex items-center gap-1 text-royal-100">
            <Sparkles size={16} />
            <span className="text-xs">Online</span>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onSuggestionClick={handleSuggestionClick}
          />
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-royal-400 to-royal-600 rounded-full flex items-center justify-center">
                <Crown size={20} className="text-white" />
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
        <div className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-royal-500 focus:border-transparent"
            disabled={isTyping}
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            className="w-12 h-12 bg-gradient-to-r from-royal-500 to-royal-600 text-white rounded-full flex items-center justify-center hover:from-royal-600 hover:to-royal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <Send size={20} />
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => handleSendMessage('Show me the menu')}
            disabled={isTyping}
            className="px-3 py-1.5 text-xs bg-royal-50 border border-royal-200 text-royal-700 rounded-full hover:bg-royal-100 transition-colors duration-200 disabled:opacity-50"
          >
            Menu
          </button>
          <button
            onClick={() => handleSendMessage('What are your popular items?')}
            disabled={isTyping}
            className="px-3 py-1.5 text-xs bg-royal-50 border border-royal-200 text-royal-700 rounded-full hover:bg-royal-100 transition-colors duration-200 disabled:opacity-50"
          >
            Popular
          </button>
          <button
            onClick={() => handleSendMessage('Show my order')}
            disabled={isTyping}
            className="px-3 py-1.5 text-xs bg-royal-50 border border-royal-200 text-royal-700 rounded-full hover:bg-royal-100 transition-colors duration-200 disabled:opacity-50"
          >
            My Order
          </button>
        </div>
      </div>
    </div>
  );
}
