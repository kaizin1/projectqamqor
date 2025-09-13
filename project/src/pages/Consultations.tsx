import React, { useState } from 'react';
import { Calendar, Clock, Video, Phone, Plus, User, MapPin } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { ru } from 'date-fns/locale';

const Consultations: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewType, setViewType] = useState<'upcoming' | 'calendar'>('upcoming');

  const mockConsultations = [
    {
      id: '1',
      title: 'Консультация с логопедом',
      specialist: 'Елена Петрова',
      specialistAvatar: 'https://images.pexels.com/photos/5207262/pexels-photo-5207262.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      child: 'Марк',
      date: new Date(2024, 0, 15, 14, 0),
      duration: 60,
      type: 'video',
      status: 'scheduled',
      location: 'Онлайн',
      description: 'Работа над произношением звуков и развитие словарного запаса'
    },
    {
      id: '2',
      title: 'Психологическая консультация',
      specialist: 'Мария Сидорова',
      specialistAvatar: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      child: 'София',
      date: new Date(2024, 0, 18, 10, 30),
      duration: 45,
      type: 'in-person',
      status: 'scheduled',
      location: 'Центр реабилитации, каб. 205',
      description: 'Работа с эмоциональным состоянием и социальной адаптацией'
    },
    {
      id: '3',
      title: 'Физиотерапия',
      specialist: 'Андрей Волков',
      specialistAvatar: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      child: 'София',
      date: new Date(2024, 0, 20, 16, 0),
      duration: 90,
      type: 'in-person',
      status: 'scheduled',
      location: 'Центр реабилитации, зал 1',
      description: 'Развитие моторных навыков и укрепление мышц'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Консультации</h1>
          <p className="text-gray-600 mt-1">Управляйте встречами со специалистами</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewType('upcoming')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewType === 'upcoming'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Предстоящие
            </button>
            <button
              onClick={() => setViewType('calendar')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewType === 'calendar'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Календарь
            </button>
          </div>
          
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus className="h-5 w-5" />
            <span>Запланировать</span>
          </button>
        </div>
      </div>

      {viewType === 'upcoming' ? (
        /* Upcoming Consultations */
        <div className="space-y-4">
          {mockConsultations.map((consultation) => (
            <div key={consultation.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img
                    src={consultation.specialistAvatar}
                    alt={consultation.specialist}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{consultation.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(consultation.status)}`}>
                        Запланировано
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{consultation.specialist}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{format(consultation.date, 'd MMMM yyyy', { locale: ru })}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{format(consultation.date, 'HH:mm')} ({consultation.duration} мин)</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        {getTypeIcon(consultation.type)}
                        <span>{consultation.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-3">
                      <strong>Ребёнок:</strong> {consultation.child}
                    </p>
                    
                    <p className="text-sm text-gray-600">{consultation.description}</p>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2">
                  {consultation.type === 'video' && (
                    <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                      <Video className="h-4 w-4" />
                      <span>Войти</span>
                    </button>
                  )}
                  
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Перенести
                  </button>
                  
                  <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                    Отменить
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Calendar View */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {format(selectedDate, 'MMMM yyyy', { locale: ru })}
            </h2>
            
            {/* Simple calendar grid - you could integrate a proper calendar library here */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => (
                <div key={day} className="py-2 text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: 35 }, (_, i) => {
                const date = addDays(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1), i - 7);
                const hasConsultation = mockConsultations.some(c => 
                  c.date.toDateString() === date.toDateString()
                );
                
                return (
                  <div
                    key={i}
                    className={`py-2 text-sm cursor-pointer hover:bg-gray-100 rounded ${
                      hasConsultation ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700'
                    }`}
                  >
                    {date.getDate()}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Консультации на выбранный день</h3>
            <div className="space-y-3">
              {mockConsultations
                .filter(c => c.date.toDateString() === selectedDate.toDateString())
                .map((consultation) => (
                  <div key={consultation.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{consultation.title}</p>
                      <p className="text-sm text-gray-600">
                        {format(consultation.date, 'HH:mm')} - {consultation.specialist}
                      </p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Подробнее
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Consultations;