import React, { useState } from 'react';
import { Send, ThumbsUp, ThumbsDown, Brain, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  rating?: 'positive' | 'negative';
}

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Здравствуйте! Я ваш ИИ-психолог. Расскажите, что вас беспокоит сегодня? Я готов помочь вам с вопросами о развитии детей, эмоциональными трудностями или просто выслушать.',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedQuestions = [
    'Как мотивировать ребёнка выполнять упражнения?',
    'Мой ребёнок стал более замкнутым, что делать?',
    'Как справиться со стрессом от ухода за особенным ребёнком?',
    'Как объяснить диагноз ребёнка его братьям и сёстрам?'
  ];

  const handleSendMessage = async (content?: string) => {
    const messageContent = content || newMessage.trim();
    if (!messageContent) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageContent,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(messageContent),
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      'Понимаю ваши переживания. Это действительно важный вопрос. В работе с детьми особенно важно создать безопасную и поддерживающую среду. Расскажите больше о конкретной ситуации?',
      'Ваши чувства абсолютно нормальны. Многие родители сталкиваются с похожими вызовами. Давайте вместе найдём подходящие стратегии. Что вы уже пробовали?',
      'Это отличный вопрос! В психологии развития есть несколько подходов к такой ситуации. Важно помнить, что каждый ребёнок уникален. Можете описать поведение более подробно?',
      'Спасибо, что доверяете мне свои переживания. Работа с особенными детьми требует много терпения и понимания. Какие конкретные моменты вызывают наибольшие трудности?'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleRateMessage = (messageId: string, rating: 'positive' | 'negative') => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId ? { ...msg, rating } : msg
      )
    );
  };

  const handleEndSession = () => {
    const endMessage: Message = {
      id: Date.now().toString(),
      content: 'Спасибо за сессию! Помните: вы делаете важную работу, и каждый маленький шаг имеет значение. Берегите себя и не стесняйтесь обращаться снова, когда понадобится поддержка.',
      sender: 'ai',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, endMessage]);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">ИИ-психолог</h2>
              <p className="text-sm text-gray-600">Всегда готов выслушать и помочь</p>
            </div>
          </div>
          
          <button
            onClick={handleEndSession}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            Завершить сессию
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl p-4 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white ml-12'
                  : 'bg-gray-100 text-gray-900 mr-12'
              }`}
            >
              {message.sender === 'ai' && (
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span className="text-sm font-medium text-purple-600">ИИ-психолог</span>
                </div>
              )}
              
              <p className="text-sm leading-relaxed">{message.content}</p>
              
              <div className="flex items-center justify-between mt-3">
                <p className={`text-xs ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {message.timestamp.toLocaleTimeString('ru-RU', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
                
                {message.sender === 'ai' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleRateMessage(message.id, 'positive')}
                      className={`p-1 rounded transition-colors ${
                        message.rating === 'positive'
                          ? 'bg-green-100 text-green-600'
                          : 'text-gray-400 hover:text-green-600'
                      }`}
                    >
                      <ThumbsUp className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleRateMessage(message.id, 'negative')}
                      className={`p-1 rounded transition-colors ${
                        message.rating === 'negative'
                          ? 'bg-red-100 text-red-600'
                          : 'text-gray-400 hover:text-red-600'
                      }`}
                    >
                      <ThumbsDown className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 p-4 rounded-2xl mr-12">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                </div>
                <span className="text-sm text-gray-600">ИИ-психолог печатает...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <div className="px-6 pb-4">
          <p className="text-sm text-gray-600 mb-3">Популярные вопросы:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(question)}
                className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors border border-gray-200"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-6 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Поделитесь своими переживаниями..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isTyping}
            />
          </div>
          
          <button
            onClick={() => handleSendMessage()}
            disabled={!newMessage.trim() || isTyping}
            className="p-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;