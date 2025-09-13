import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Plus, Star } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { ru } from 'date-fns/locale';

const Events: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Все мероприятия' },
    { id: 'workshop', name: 'Мастер-классы' },
    { id: 'seminar', name: 'Семинары' },
    { id: 'support', name: 'Группы поддержки' },
    { id: 'therapy', name: 'Терапевтические сессии' }
  ];

  const mockEvents = [
    {
      id: '1',
      title: 'Мастер-класс по развитию речи',
      description: 'Практические упражнения для развития речевых навыков у детей с аутизмом',
      date: addDays(new Date(), 3),
      location: 'Центр реабилитации, зал 2',
      maxParticipants: 15,
      registeredCount: 8,
      category: 'workshop',
      isRegistered: false,
      image: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2'
    },
    {
      id: '2',
      title: 'Группа поддержки для родителей',
      description: 'Встреча родителей детей с особенностями развития для обмена опытом',
      date: addDays(new Date(), 7),
      location: 'Онлайн',
      maxParticipants: 20,
      registeredCount: 12,
      category: 'support',
      isRegistered: true,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2'
    },
    {
      id: '3',
      title: 'Семинар по сенсорной интеграции',
      description: 'Теория и практика сенсорной интеграции в коррекционной работе',
      date: addDays(new Date(), 10),
      location: 'Центр реабилитации, конференц-зал',
      maxParticipants: 30,
      registeredCount: 25,
      category: 'seminar',
      isRegistered: false,
      image: 'https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2'
    }
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? mockEvents 
    : mockEvents.filter(event => event.category === selectedCategory);

  const handleRegister = (eventId: string) => {
    console.log('Register for event:', eventId);
  };

  const handleAddToCalendar = (eventId: string) => {
    console.log('Add to calendar:', eventId);
  };

  const handleShare = (eventId: string) => {
    console.log('Share event:', eventId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Мероприятия</h1>
          <p className="text-gray-600 mt-1">Участвуйте в образовательных и поддерживающих мероприятиях</p>
        </div>
        
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Plus className="h-5 w-5" />
          <span>Предложить мероприятие</span>
        </button>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            {/* Event Image */}
            <div className="aspect-video bg-gray-200 overflow-hidden relative">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              {event.isRegistered && (
                <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                  <Star className="h-3 w-3" />
                  <span>Зарегистрирован</span>
                </div>
              )}
            </div>

            {/* Event Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{event.description}</p>

              {/* Event Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{format(event.date, 'd MMMM yyyy, HH:mm', { locale: ru })}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{event.registeredCount} из {event.maxParticipants} участников</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(event.registeredCount / event.maxParticipants) * 100}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                {!event.isRegistered ? (
                  <button
                    onClick={() => handleRegister(event.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Зарегистрироваться
                  </button>
                ) : (
                  <button className="flex-1 bg-green-600 text-white text-sm font-medium py-2 px-4 rounded-lg cursor-default">
                    Зарегистрирован
                  </button>
                )}
                
                <button
                  onClick={() => handleAddToCalendar(event.id)}
                  className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  В календарь
                </button>
                
                <button
                  onClick={() => handleShare(event.id)}
                  className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Поделиться
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Мероприятия не найдены</h3>
          <p className="text-gray-600">В выбранной категории пока нет мероприятий</p>
        </div>
      )}
    </div>
  );
};

export default Events;