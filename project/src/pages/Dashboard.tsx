import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  MessageCircle, 
  BookOpen, 
  Brain,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
  CalendarDays,
  Bell,
  ArrowRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const mockChildren = [
    {
      id: '1',
      name: 'Марк',
      age: 8,
      condition: 'Аутизм',
      progress: 75,
      avatar: 'https://images.pexels.com/photos/1068730/pexels-photo-1068730.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    },
    {
      id: '2',
      name: 'София',
      age: 6,
      condition: 'ДЦП',
      progress: 60,
      avatar: 'https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    }
  ];

  const mockNotifications = [
    {
      id: '1',
      title: 'Новое сообщение от логопеда',
      message: 'Елена Петрова отправила сообщение о прогрессе Марка',
      time: '30 мин назад',
      type: 'message'
    },
    {
      id: '2',
      title: 'Напоминание о консультации',
      message: 'Завтра в 14:00 консультация с психологом',
      time: '2 часа назад',
      type: 'reminder'
    },
    {
      id: '3',
      title: 'Новое мероприятие',
      message: 'Мастер-класс по развитию речи - регистрация открыта',
      time: '1 день назад',
      type: 'event'
    }
  ];

  const mockUpcomingEvents = [
    {
      id: '1',
      title: 'Мастер-класс по развитию речи',
      date: '15 января, 14:00',
      location: 'Центр реабилитации'
    },
    {
      id: '2',
      title: 'Группа поддержки для родителей',
      date: '20 января, 18:00',
      location: 'Онлайн'
    }
  ];
  const quickActions = [
    {
      icon: Users,
      title: 'Мои дети',
      description: 'Управление профилями детей',
      color: 'bg-blue-500',
      link: '/children'
    },
    {
      icon: Calendar,
      title: 'Консультации',
      description: 'Запланировать встречу',
      color: 'bg-green-500',
      link: '/consultations'
    },
    {
      icon: MessageCircle,
      title: 'Чат',
      description: 'Связь со специалистами',
      color: 'bg-purple-500',
      link: '/chat'
    },
    {
      icon: Brain,
      title: 'ИИ-психолог',
      description: 'Получить консультацию',
      color: 'bg-orange-500',
      link: '/ai-psychologist'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Добро пожаловать обратно!</h1>
        <p className="text-blue-100">Сегодня отличный день для работы над развитием детей</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.link}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
            >
              <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Children Cards */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Мои дети</h2>
            <Link
              to="/children"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Посмотреть всех
            </Link>
          </div>
          
          <div className="space-y-4">
            {mockChildren.map((child) => (
              <div key={child.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={child.avatar}
                  alt={child.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{child.name}, {child.age} лет</h3>
                  <p className="text-sm text-gray-600">{child.condition}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{child.progress}%</div>
                  <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${child.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Уведомления</h2>
            <Link
              to="/notifications"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
            >
              <span>Все</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {mockNotifications.map((notification) => (
              <div key={notification.id} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <h4 className="text-sm font-medium text-gray-900 mb-1">{notification.title}</h4>
                <p className="text-xs text-gray-600 mb-1">{notification.message}</p>
                <p className="text-xs text-gray-500">{notification.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Последняя активность</h2>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Марк выполнил упражнение "Развитие речи"</p>
                <p className="text-xs text-gray-600">2 часа назад</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Запланирована консультация с логопедом</p>
                <p className="text-xs text-gray-600">Завтра в 14:00</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <MessageCircle className="h-5 w-5 text-purple-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">Новое сообщение от специалиста</p>
                <p className="text-xs text-gray-600">1 день назад</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Ближайшие мероприятия</h2>
            <Link
              to="/events"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
            >
              <span>Все</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {mockUpcomingEvents.map((event) => (
              <div key={event.id} className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-medium text-gray-900 mb-1">{event.title}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CalendarDays className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Активные планы</p>
              <p className="text-2xl font-bold text-gray-900">4</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Консультации</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ресурсы</p>
              <p className="text-2xl font-bold text-gray-900">25</p>
            </div>
            <BookOpen className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;