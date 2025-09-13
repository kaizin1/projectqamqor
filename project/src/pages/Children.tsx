import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, User, Calendar, FileText, TrendingUp } from 'lucide-react';

const Children: React.FC = () => {
  const [children] = useState([
    {
      id: '1',
      name: 'Марк Иванов',
      age: 8,
      condition: 'Расстройство аутистического спектра',
      progress: 75,
      activePlans: 3,
      nextConsultation: '2024-01-15T14:00',
      avatar: 'https://images.pexels.com/photos/1068730/pexels-photo-1068730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      description: 'Активный и любознательный мальчик, показывает хорошие результаты в развитии социальных навыков.'
    },
    {
      id: '2',
      name: 'София Иванова',
      age: 6,
      condition: 'Детский церебральный паралич',
      progress: 60,
      activePlans: 2,
      nextConsultation: '2024-01-20T10:30',
      avatar: 'https://images.pexels.com/photos/1379636/pexels-photo-1379636.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      description: 'Веселая девочка с большой силой воли, активно работает над развитием моторных навыков.'
    }
  ]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Мои дети</h1>
          <p className="text-gray-600 mt-1">Управляйте профилями и прогрессом ваших детей</p>
        </div>
        
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Plus className="h-5 w-5" />
          <span>Добавить ребёнка</span>
        </button>
      </div>

      {/* Children Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {children.map((child) => (
          <div key={child.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            {/* Child Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-start space-x-4">
                <img
                  src={child.avatar}
                  alt={child.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{child.name}</h3>
                  <p className="text-gray-600">{child.age} лет</p>
                  <p className="text-sm text-blue-600 mt-1">{child.condition}</p>
                </div>
                <Link
                  to={`/children/${child.id}`}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Подробнее
                </Link>
              </div>
              
              <p className="mt-4 text-sm text-gray-700">{child.description}</p>
            </div>

            {/* Progress */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Общий прогресс</span>
                <span className="text-sm font-semibold text-gray-900">{child.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${child.progress}%` }}
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="p-6 border-b border-gray-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <FileText className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-lg font-semibold text-gray-900">{child.activePlans}</p>
                  <p className="text-xs text-gray-600">Активные планы</p>
                </div>
                
                <div>
                  <Calendar className="h-5 w-5 text-green-500 mx-auto mb-1" />
                  <p className="text-lg font-semibold text-gray-900">12</p>
                  <p className="text-xs text-gray-600">Выполнено</p>
                </div>
                
                <div>
                  <TrendingUp className="h-5 w-5 text-purple-500 mx-auto mb-1" />
                  <p className="text-lg font-semibold text-gray-900">+15%</p>
                  <p className="text-xs text-gray-600">За месяц</p>
                </div>
              </div>
            </div>

            {/* Next Consultation */}
            <div className="p-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Следующая консультация</p>
                    <p className="text-sm text-blue-700">{formatDate(child.nextConsultation)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-6 pt-0 flex space-x-3">
              <Link
                to={`/children/${child.id}/plans`}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg text-center transition-colors"
              >
                Планы
              </Link>
              <Link
                to={`/consultations?child=${child.id}`}
                className="flex-1 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg text-center transition-colors"
              >
                Консультации
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State when no children */}
      {children.length === 0 && (
        <div className="text-center py-12">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Пока нет детей</h3>
          <p className="text-gray-600 mb-6">Добавьте профиль первого ребёнка для начала работы</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
            Добавить ребёнка
          </button>
        </div>
      )}
    </div>
  );
};

export default Children;