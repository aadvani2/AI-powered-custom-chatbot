'use client';

import { ChatMessage as ChatMessageType } from '../lib/chatbot';
import { Crown, User, Bot } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
  onSuggestionClick: (suggestion: string) => void;
}

export default function ChatMessage({ message, onSuggestionClick }: ChatMessageProps) {
  const isBot = message.type === 'bot';
  
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex items-start gap-3 max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isBot 
            ? 'bg-gradient-to-br from-royal-400 to-royal-600 text-white' 
            : 'bg-gray-200 text-gray-600'
        }`}>
          {isBot ? (
            <Crown size={20} />
          ) : (
            <User size={20} />
          )}
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
          <div className={`rounded-2xl px-4 py-3 shadow-sm ${
            isBot 
              ? 'bg-white border border-gray-200 text-gray-800' 
              : 'bg-gradient-to-r from-royal-500 to-royal-600 text-white'
          }`}>
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {message.content}
            </div>
          </div>

          {/* Timestamp */}
          <div className="text-xs text-gray-500 mt-1 px-2">
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>

          {/* Suggestions */}
          {isBot && message.suggestions && message.suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {message.suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => onSuggestionClick(suggestion)}
                  className="px-3 py-1.5 text-xs bg-royal-50 border border-royal-200 text-royal-700 rounded-full hover:bg-royal-100 hover:border-royal-300 transition-colors duration-200"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
