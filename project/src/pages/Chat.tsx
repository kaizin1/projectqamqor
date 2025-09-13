import React, { useState } from 'react';
import { MessageCircle, Send, Paperclip, Mic, Camera, Phone, Video, Users } from 'lucide-react';

const Chat: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<string | null>('1');
  const [newMessage, setNewMessage] = useState('');

  const chatList = [
    {
      id: '1',
      title: 'Логопед Елена Петрова',
      type: 'specialist',
      lastMessage: 'Как дела с упражнениями по развитию речи?',
      timestamp: '14:30',
      unread: 2,
      avatar: 'https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      online: true
    },
    {
      id: '2',
      title: 'Поддержка Qamqor',
      type: 'support',
      lastMessage: 'Спасибо за обращение! Мы поможем вам.',
      timestamp: '12:15',
      unread: 0,
      avatar: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      online: false
    },
    {
      id: '3',
      title: 'Родительский форум',
      type: 'group',
      lastMessage: 'Анна: Поделилась новым ресурсом',
      timestamp: '10:45',
      unread: 5,
      avatar: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      online: false
    }
  ];

  const messages = [
    {
      id: '1',
      senderId: '2',
      senderName: 'Елена Петрова',
      content: 'Здравствуйте! Как дела с упражнениями по развитию речи, которые мы обсуждали на прошлой встрече?',
      timestamp: '14:25',
      type: 'text'
    },
    {
      id: '2',
      senderId: '1',
      senderName: 'Вы',
      content: 'Привет! Марк делает успехи, но иногда забывает выполнять упражнения. Есть идеи, как мотивировать его?',
      timestamp: '14:27',
      type: 'text'
    },
    {
      id: '3',
      senderId: '2',
      senderName: 'Елена Петрова',
      content: 'Отлично! Предлагаю добавить игровые элементы. Можно использовать систему наград или превратить упражнения в игру.',
      timestamp: '14:30',
      type: 'text'
    }
  ];

  const currentChat = chatList.find(chat => chat.id === selectedChat);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      setNewMessage('');
    }
  };

  const getChatIcon = (type: string) => {
    switch (type) {
      case 'group':
        return <Users className="h-5 w-5" />;
      default:
        return <MessageCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Chat List */}
      <div className="w-1/3 border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Чаты</h2>
        </div>
        
        <div className="overflow-y-auto h-full">
          {chatList.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="relative">
                  <img
                    src={chat.avatar}
                    alt={chat.title}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {chat.title}
                    </h3>
                    <span className="text-xs text-gray-500">{chat.timestamp}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full ml-2">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center mt-1 space-x-1">
                    {getChatIcon(chat.type)}
                    <span className="text-xs text-gray-500 capitalize">{chat.type === 'specialist' ? 'Специалист' : chat.type === 'support' ? 'Поддержка' : 'Группа'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={currentChat?.avatar}
                  alt={currentChat?.title}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{currentChat?.title}</h3>
                  <p className="text-sm text-green-500">Онлайн</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Phone className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Video className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.senderName === 'Вы' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.senderName === 'Вы'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-900 shadow-sm border border-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.senderName === 'Вы' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Paperclip className="h-5 w-5" />
              </button>
              
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Camera className="h-5 w-5" />
              </button>
              
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Введите сообщение..."
                  className="w-full px-4 py-2 bg-gray-100 border-0 rounded-full focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
              </div>
              
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Mic className="h-5 w-5" />
              </button>
              
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Выберите чат</h3>
            <p className="text-gray-600">Начните общение со специалистами или другими родителями</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;