import React, { useState } from 'react';
import { Search, Star, Download, Eye, Plus, TrendingUp, Calculator, Calendar, Users, Award, Zap } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  downloads: number;
  preview: string;
  icon: any;
  features: string[];
  badge?: string;
}

const TemplateGallery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const templates: Template[] = [
    {
      id: '1',
      name: 'Business Budget Tracker',
      description: 'Comprehensive budget planning with expense tracking, forecasting, and variance analysis.',
      category: 'finance',
      rating: 4.8,
      downloads: 2543,
      preview: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: Calculator,
      features: ['Automated calculations', 'Monthly forecasting', 'Expense categories', 'Visual charts'],
      badge: 'Popular'
    },
    {
      id: '2',
      name: 'Project Timeline Manager',
      description: 'Track project milestones, deadlines, and team assignments with Gantt-style visualization.',
      category: 'project',
      rating: 4.9,
      downloads: 1876,
      preview: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: Calendar,
      features: ['Timeline visualization', 'Task dependencies', 'Progress tracking', 'Team collaboration'],
      badge: 'Premium'
    },
    {
      id: '3',
      name: 'Sales Performance Dashboard',
      description: 'Monitor sales metrics, track team performance, and analyze revenue trends.',
      category: 'sales',
      rating: 4.7,
      downloads: 3201,
      preview: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpg?auto=compress&cs=tinysrgb&w=600',
      icon: TrendingUp,
      features: ['KPI tracking', 'Team leaderboards', 'Revenue forecasting', 'Client analytics'],
      badge: 'Trending'
    },
    {
      id: '4',
      name: 'Employee Management System',
      description: 'Manage employee data, track performance, and handle HR processes efficiently.',
      category: 'hr',
      rating: 4.6,
      downloads: 1543,
      preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpg?auto=compress&cs=tinysrgb&w=600',
      icon: Users,
      features: ['Employee profiles', 'Performance reviews', 'Attendance tracking', 'Payroll integration']
    },
    {
      id: '5',
      name: 'Inventory Management',
      description: 'Track stock levels, manage suppliers, and automate reorder processes.',
      category: 'operations',
      rating: 4.5,
      downloads: 987,
      preview: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpg?auto=compress&cs=tinysrgb&w=600',
      icon: Calculator,
      features: ['Stock tracking', 'Supplier management', 'Auto-reorder alerts', 'Cost analysis']
    },
    {
      id: '6',
      name: 'Marketing Campaign Tracker',
      description: 'Plan, execute, and analyze marketing campaigns across multiple channels.',
      category: 'marketing',
      rating: 4.4,
      downloads: 1234,
      preview: 'https://images.pexels.com/photos/7688047/pexels-photo-7688047.jpeg?auto=compress&cs=tinysrgb&w=600',
      icon: TrendingUp,
      features: ['Campaign planning', 'ROI tracking', 'Multi-channel analysis', 'Budget allocation']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Templates', count: templates.length },
    { id: 'finance', name: 'Finance', count: templates.filter(t => t.category === 'finance').length },
    { id: 'project', name: 'Project Management', count: templates.filter(t => t.category === 'project').length },
    { id: 'sales', name: 'Sales', count: templates.filter(t => t.category === 'sales').length },
    { id: 'hr', name: 'Human Resources', count: templates.filter(t => t.category === 'hr').length },
    { id: 'operations', name: 'Operations', count: templates.filter(t => t.category === 'operations').length },
    { id: 'marketing', name: 'Marketing', count: templates.filter(t => t.category === 'marketing').length }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Popular': return 'bg-orange-500 text-white';
      case 'Premium': return 'bg-purple-500 text-white';
      case 'Trending': return 'bg-green-500 text-white';
      case 'New': return 'bg-blue-500 text-white';
      case 'Featured': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">
                Template Gallery
              </h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Professional spreadsheet templates designed for modern businesses. 
              Boost productivity with ready-to-use solutions.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-yellow-500" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>Instant Download</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-green-500" />
                <span>10k+ Users</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              />
            </div>
          </div>
          
          <div className="lg:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => {
            const Icon = template.icon;
            return (
              <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={template.preview}
                    alt={template.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Badge */}
                  {template.badge && (
                    <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(template.badge)}`}>
                      {template.badge}
                    </div>
                  )}
                  
                  {/* Icon */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-white rounded-lg p-2 shadow-sm">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {template.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm text-yellow-600 ml-2 bg-yellow-50 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-medium">{template.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{template.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1.5">
                      {template.features.slice(0, 2).map(feature => (
                        <span key={feature} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">
                          {feature}
                        </span>
                      ))}
                      {template.features.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                          +{template.features.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Download className="w-3 h-3" />
                      <span>{template.downloads.toLocaleString()}</span>
                    </div>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full capitalize text-xs">
                      {template.category}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      <Download className="w-4 h-4" />
                      <span>Use Template</span>
                    </button>
                    <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">No templates found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search terms or filters</p>
            <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mx-auto font-medium">
              <Plus className="w-4 h-4" />
              <span>Create Custom Template</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateGallery;