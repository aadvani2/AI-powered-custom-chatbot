'use client';

import { useState } from 'react';
import { MenuItem, getAllMenuItems, getMenuItemsByCategory, getVegetarianItems, getSpicyItems, getItemsByPriceRange } from '../data/menu';
import { Search, Filter, Star, Clock, DollarSign } from 'lucide-react';

interface MenuBrowserProps {
  onAddToOrder: (item: MenuItem, quantity: number) => void;
}

export default function MenuBrowser({ onAddToOrder }: MenuBrowserProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'main_courses', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'hookah', name: 'Hookah' },
    { id: 'sides', name: 'Sides' }
  ];

  const priceRanges = [
    { id: 'all', name: 'All Prices' },
    { id: 'under10', name: 'Under $10' },
    { id: '10-20', name: '$10 - $20' },
    { id: '20-30', name: '$20 - $30' },
    { id: 'over30', name: 'Over $30' }
  ];

  const dietaryOptions = [
    { id: 'all', name: 'All Items' },
    { id: 'vegetarian', name: 'Vegetarian' },
    { id: 'spicy', name: 'Spicy' }
  ];

  let filteredItems = getAllMenuItems();

  // Apply category filter
  if (selectedCategory !== 'all') {
    filteredItems = getMenuItemsByCategory(selectedCategory);
  }

  // Apply price filter
  if (priceFilter !== 'all') {
    switch (priceFilter) {
      case 'under10':
        filteredItems = filteredItems.filter(item => item.price < 10);
        break;
      case '10-20':
        filteredItems = filteredItems.filter(item => item.price >= 10 && item.price <= 20);
        break;
      case '20-30':
        filteredItems = filteredItems.filter(item => item.price >= 20 && item.price <= 30);
        break;
      case 'over30':
        filteredItems = filteredItems.filter(item => item.price > 30);
        break;
    }
  }

  // Apply dietary filter
  if (dietaryFilter !== 'all') {
    switch (dietaryFilter) {
      case 'vegetarian':
        filteredItems = filteredItems.filter(item => item.vegetarian);
        break;
      case 'spicy':
        filteredItems = filteredItems.filter(item => item.spicy);
        break;
    }
  }

  // Apply search filter
  if (searchTerm) {
    filteredItems = filteredItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const handleAddToOrder = (item: MenuItem) => {
    onAddToOrder(item, 1);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Search and Filters */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-500"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-500"
          >
            {priceRanges.map(range => (
              <option key={range.id} value={range.id}>{range.name}</option>
            ))}
          </select>

          <select
            value={dietaryFilter}
            onChange={(e) => setDietaryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-500"
          >
            {dietaryOptions.map(option => (
              <option key={option.id} value={option.id}>{option.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-h-96 overflow-y-auto">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Search size={48} className="mx-auto mb-4 text-gray-300" />
            <p>No items found matching your criteria</p>
          </div>
        ) : (
          <div className="grid gap-4 p-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      {item.popular && <Star size={16} className="text-yellow-500 fill-current" />}
                      {item.vegetarian && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Veg</span>}
                      {item.spicy && <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Spicy</span>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <DollarSign size={12} />
                        <span>${item.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{item.preparationTime}min</span>
                      </div>
                      {item.calories && (
                        <span>{item.calories} cal</span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddToOrder(item)}
                    className="ml-4 px-4 py-2 bg-royal-500 text-white rounded-lg hover:bg-royal-600 transition-colors text-sm font-medium"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
