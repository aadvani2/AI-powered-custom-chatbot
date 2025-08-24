'use client';

import { OrderItem } from '../lib/chatbot';
import { Trash2, Plus, Minus } from 'lucide-react';

interface OrderSummaryProps {
  items: OrderItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearOrder: () => void;
  onPlaceOrder: () => void;
}

export default function OrderSummary({ 
  items, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearOrder, 
  onPlaceOrder 
}: OrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const tip = subtotal * 0.15; // 15% tip
  const total = subtotal + tax + tip;

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Order</h3>
        <p className="text-gray-500 text-center py-8">Your order is empty</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">Your Order</h3>
          <button
            onClick={onClearOrder}
            className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            <Trash2 size={14} />
            Clear
          </button>
        </div>
      </div>

      <div className="max-h-64 overflow-y-auto">
        {items.map((orderItem) => (
          <div key={orderItem.item.id} className="p-4 border-b border-gray-100 last:border-b-0">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{orderItem.item.name}</h4>
                <p className="text-sm text-gray-600">{orderItem.item.description}</p>
                <p className="text-sm text-gray-500">
                  ${orderItem.item.price.toFixed(2)} each
                </p>
              </div>
              <button
                onClick={() => onRemoveItem(orderItem.item.id)}
                className="text-red-500 hover:text-red-700 ml-2"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(orderItem.item.id, orderItem.quantity - 1)}
                  disabled={orderItem.quantity <= 1}
                  className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center"
                >
                  <Minus size={12} />
                </button>
                <span className="w-8 text-center font-medium">{orderItem.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(orderItem.item.id, orderItem.quantity + 1)}
                  className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                >
                  <Plus size={12} />
                </button>
              </div>
              <span className="font-medium text-gray-800">
                ${(orderItem.item.price * orderItem.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-gray-800">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax (8%)</span>
            <span className="text-gray-800">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tip (15%)</span>
            <span className="text-gray-800">${tip.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-200">
            <span className="font-semibold text-gray-800">Total</span>
            <span className="font-semibold text-gray-800">${total.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={onPlaceOrder}
          className="w-full mt-4 bg-gradient-to-r from-royal-500 to-royal-600 text-white py-3 px-4 rounded-lg font-medium hover:from-royal-600 hover:to-royal-700 transition-all duration-200"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
