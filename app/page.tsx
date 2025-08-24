'use client';

import { useState } from 'react';
import ChatInterface from '../components/ChatInterface';
import OrderSummary from '../components/OrderSummary';
import MenuBrowser from '../components/MenuBrowser';
import ReservationForm from '../components/ReservationForm';
import { Crown, MapPin, Clock, Phone, MessageCircle, ShoppingCart, Calendar, Menu } from 'lucide-react';
import { OrderItem, chatbot } from '../lib/chatbot';
import { MenuItem } from '../data/menu';

type TabType = 'chat' | 'menu' | 'order' | 'reservation';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);

  const handleAddToOrder = (item: MenuItem, quantity: number) => {
    setCurrentOrder(prev => {
      const existingItem = prev.find(orderItem => orderItem.item.id === item.id);
      if (existingItem) {
        return prev.map(orderItem =>
          orderItem.item.id === item.id
            ? { ...orderItem, quantity: orderItem.quantity + quantity }
            : orderItem
        );
      } else {
        return [...prev, { item, quantity }];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
    } else {
      setCurrentOrder(prev =>
        prev.map(orderItem =>
          orderItem.item.id === itemId
            ? { ...orderItem, quantity }
            : orderItem
        )
      );
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setCurrentOrder(prev => prev.filter(orderItem => orderItem.item.id !== itemId));
  };

  const handleClearOrder = () => {
    setCurrentOrder([]);
  };

  const handlePlaceOrder = () => {
    // This would integrate with the chatbot's order processing
    const orderMessage = `Place order for ${currentOrder.length} items`;
    // You could trigger the chatbot to process this
    setCurrentOrder([]);
    setActiveTab('chat');
  };

  const handleReservationSubmit = (reservation: any) => {
    // Handle reservation submission
    console.log('Reservation submitted:', reservation);
    setActiveTab('chat');
  };

  const tabs = [
    {
      id: 'chat' as TabType,
      name: 'AI Assistant',
      icon: MessageCircle,
      description: 'Chat with our AI'
    },
    {
      id: 'menu' as TabType,
      name: 'Menu',
      icon: Menu,
      description: 'Browse our menu'
    },
    {
      id: 'order' as TabType,
      name: 'Order',
      icon: ShoppingCart,
      description: 'View your order'
    },
    {
      id: 'reservation' as TabType,
      name: 'Reservation',
      icon: Calendar,
      description: 'Book a table'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-royal-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-royal-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-royal-500 to-royal-600 rounded-full flex items-center justify-center">
                <Crown size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-royal font-bold text-royal-800">Royal Lounge</h1>
                <p className="text-sm text-royal-600">Restaurant & Hookah Lounge</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6 text-sm text-royal-700">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Royal Street</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>Open Now</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-royal-500 to-royal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{tab.name}</span>
                  <span className="sm:hidden">{tab.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-royal-200">
              <h2 className="text-xl font-royal font-semibold text-royal-800 mb-4">
                Welcome to Royal Lounge
              </h2>
              <p className="text-gray-600 mb-4">
                Experience the finest Middle Eastern cuisine and premium hookah in an elegant, 
                royal atmosphere. Our AI assistant is here to guide you through our menu and 
                help you place your order.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-royal-500 rounded-full"></div>
                  <span className="text-gray-700">Authentic Middle Eastern Cuisine</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-royal-500 rounded-full"></div>
                  <span className="text-gray-700">Premium Hookah Selection</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-royal-500 rounded-full"></div>
                  <span className="text-gray-700">Elegant Royal Atmosphere</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-royal-500 rounded-full"></div>
                  <span className="text-gray-700">AI-Powered Ordering</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-royal-200">
              <h3 className="text-lg font-royal font-semibold text-royal-800 mb-4">
                Hours of Operation
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Thursday</span>
                  <span>11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday - Saturday</span>
                  <span>11:00 AM - 12:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>12:00 PM - 10:00 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-royal-200">
              <h3 className="text-lg font-royal font-semibold text-royal-800 mb-4">
                Contact Information
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-royal-500" />
                  <span>123 Royal Street, Downtown District</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-royal-500" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-royal-500" />
                  <span>Reservations Recommended</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'chat' && (
              <div className="bg-white rounded-2xl shadow-xl border border-royal-200 overflow-hidden h-[600px]">
                <ChatInterface />
              </div>
            )}

            {activeTab === 'menu' && (
              <div className="space-y-6">
                <MenuBrowser onAddToOrder={handleAddToOrder} />
                {currentOrder.length > 0 && (
                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Quick Order Summary ({currentOrder.length} items)
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Total: ${currentOrder.reduce((sum, item) => sum + (item.item.price * item.quantity), 0).toFixed(2)}
                      </span>
                      <button
                        onClick={() => setActiveTab('order')}
                        className="px-4 py-2 bg-royal-500 text-white rounded-lg hover:bg-royal-600 transition-colors text-sm"
                      >
                        View Order
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'order' && (
              <OrderSummary
                items={currentOrder}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearOrder={handleClearOrder}
                onPlaceOrder={handlePlaceOrder}
              />
            )}

            {activeTab === 'reservation' && (
              <ReservationForm
                onSubmit={handleReservationSubmit}
                onCancel={() => setActiveTab('chat')}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-royal-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Crown size={24} className="text-royal-400" />
              <h3 className="text-xl font-royal font-semibold">Royal Lounge</h3>
            </div>
            <p className="text-royal-200 text-sm">
              Experience the royal treatment with our AI-powered ordering system
            </p>
            <p className="text-royal-300 text-xs mt-2">
              © 2024 Royal Lounge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
