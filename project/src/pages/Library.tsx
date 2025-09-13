import React, { useState } from 'react';
import { Search, BookOpen, Play, FileText, Heart, Share2, Filter } from 'lucide-react';

const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', name: 'Все категории' },
    { id: 'autism', name: 'Аутизм' },
    { id: 'cp', name: 'ДЦП' },
    { id: 'speech', name: 'Речевые нарушения' },
    { id: 'psychology', name: 'Психология' },
    { id: 'education', name: 'Образование' },
    { id: 'family', name: 'Семья и отношения' }
  ];

  const types = [
    { id: 'all', name: 'Все типы', icon: FileText },
    { id: 'article', name: 'Статьи', icon: FileText },
    { id: 'video', name: 'Видео', icon: Play },
    { id: 'guide', name: 'Гайды', icon: BookOpen }
  ];

  const mockResources = [
    {
      id: '1',
      title: 'Как развивать речь ребёнка с аутизмом: практические советы',
      description: 'Подробное руководство по методам и техникам развития речевых навыков у детей с РАС',
      type: 'article',
      category: 'autism',
      thumbnail: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      readTime: '15 мин',
      isFavorite: true,
      author: 'Елена Петрова',
      date: '2024-01-10'
    },
    {
      id: '2',
      title: 'Физическая терапия при ДЦП: упражнения для дома',
      description: 'Видеоурок с демонстрацией эффективных упражнений для детей с церебральным параличом',
      type: 'video',
      category: 'cp',
      thumbnail: 'https://images.pexels.com/photos/6111755/pexels-photo-6111755.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      duration: '25 мин',
      isFavorite: false,
      author: 'Андрей Волков',
      date: '2024-01-08'
    },
    {
      id: '3',
      title: 'Полный гайд по сенсорной интеграции',
      description: 'Комплексное руководство по теории и практике сенсорной интеграции в коррекционной работе',
      type: 'guide',
      category: 'psychology',
      thumbnail: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      pages: '45 стр',
      isFavorite: true,
      author: 'Мария Сидорова',
      date: '2024-01-05'
    },
    {
      id: '4',
      title: 'Эмоциональная поддержка семьи особенного ребёнка',
      description: 'Практические рекомендации по созданию здоровой атмосферы в семье и профилактике выгорания',
      type: 'article',
      category: 'family',
      thumbnail: 'https://images.pexels.com/photos/3952048/pexels-photo-3952048.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      readTime: '12 мин',
      isFavorite: false,
      author: 'Ольга Назарова',
      date: '2024-01-03'
    },
    {
      id: '5',
      title: 'Логопедические игры для развития артикуляции',
      description: 'Коллекция увлекательных игр и упражнений для улучшения произношения звуков',
      type: 'video',
      category: 'speech',
      thumbnail: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      duration: '18 мин',
      isFavorite: false,
      author: 'Елена Петрова',
      date: '2023-12-28'
    },
    {
      id: '6',
      title: 'Инклюзивное образование: методы и подходы',
      description: 'Современные подходы к инклюзивному образованию детей с особенностями развития',
      type: 'guide',
      category: 'education',
      thumbnail: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      pages: '62 стр',
      isFavorite: true,
      author: 'Игорь Смирнов',
      date: '2023-12-25'
    }
  ];

  const filteredResources = mockResources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    const typeObj = types.find(t => t.id === type);
    const Icon = typeObj?.icon || FileText;
    return <Icon className="h-4 w-4" />;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article':
        return 'bg-blue-100 text-blue-700';
      case 'video':
        return 'bg-red-100 text-red-700';
      case 'guide':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const toggleFavorite = (resourceId: string) => {
    // Handle favorite toggle
    console.log('Toggle favorite for:', resourceId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Библиотека ресурсов</h1>
        <p className="text-gray-600 mt-1">Полезные материалы для развития и поддержки детей</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по ресурсам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Type Filter */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {types.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedType === type.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{type.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Найдено: <span className="font-medium">{filteredResources.length}</span> ресурсов
        </p>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            {/* Thumbnail */}
            <div className="aspect-video bg-gray-200 overflow-hidden relative">
              <img
                src={resource.thumbnail}
                alt={resource.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Type Badge */}
              <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getTypeColor(resource.type)}`}>
                {getTypeIcon(resource.type)}
                <span>
                  {resource.type === 'article' && 'Статья'}
                  {resource.type === 'video' && 'Видео'}
                  {resource.type === 'guide' && 'Гайд'}
                </span>
              </div>

              {/* Play Button for Videos */}
              {resource.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-black bg-opacity-70 rounded-full flex items-center justify-center group-hover:bg-opacity-80 transition-colors">
                    <Play className="h-6 w-6 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {resource.title}
                </h3>
                
                <button
                  onClick={() => toggleFavorite(resource.id)}
                  className={`ml-2 p-1 rounded transition-colors ${
                    resource.isFavorite
                      ? 'text-red-500 hover:text-red-600'
                      : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${resource.isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {resource.description}
              </p>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>
                  {resource.readTime || resource.duration || resource.pages}
                </span>
                <span>{new Date(resource.date).toLocaleDateString('ru-RU')}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {resource.author}
                </span>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                  
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Открыть
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Ресурсы не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры поиска или фильтры</p>
        </div>
      )}
    </div>
  );
};

export default Library;