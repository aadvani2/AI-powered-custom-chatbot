import { getAllMenuItems, getMenuItemsByCategory, getPopularItems, getVegetarianItems, getSpicyItems, searchMenuItems, getItemsByPriceRange, getItemsByPreparationTime, MenuItem } from '../data/menu';

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export interface OrderItem {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
  modifications?: string[];
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  tax: number;
  tip: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  timestamp: Date;
  estimatedPickupTime?: Date;
  customerName?: string;
  customerPhone?: string;
  paymentMethod?: 'cash' | 'card' | 'online';
  deliveryAddress?: string;
  isDelivery: boolean;
}

export interface Reservation {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: Date;
  time: string;
  partySize: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  timestamp: Date;
}

export interface CustomerPreferences {
  dietaryRestrictions: string[];
  allergies: string[];
  spicePreference: 'mild' | 'medium' | 'hot';
  favoriteCategories: string[];
  previousOrders: Order[];
}

class RoyalLoungeChatbot {
  private currentOrder: OrderItem[] = [];
  private orderHistory: Order[] = [];
  private reservations: Reservation[] = [];
  private customerPreferences: CustomerPreferences = {
    dietaryRestrictions: [],
    allergies: [],
    spicePreference: 'medium',
    favoriteCategories: [],
    previousOrders: []
  };
  private conversationContext: {
    currentTopic?: string;
    lastQuestion?: string;
    waitingFor?: string;
    customerName?: string;
    customerPhone?: string;
    isDelivery?: boolean;
    deliveryAddress?: string;
  } = {};

  private generateResponse(userMessage: string): { response: string; suggestions?: string[] } {
    const message = userMessage.toLowerCase().trim();

    // Handle context-based responses
    if (this.conversationContext.waitingFor) {
      return this.handleContextualResponse(message);
    }

    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        response: "Welcome to Royal Lounge! 👑 I'm your AI assistant, ready to help you explore our exquisite menu and place your order. We offer authentic Middle Eastern cuisine and premium hookah experiences. How can I assist you today?",
        suggestions: ['Show me the menu', 'What are your popular items?', 'I want to order', 'Make a reservation', 'Tell me about your hookah']
      };
    }

    // Menu requests
    if (message.includes('menu') || message.includes('food') || message.includes('what do you have')) {
      return {
        response: "Here's what we offer at Royal Lounge:\n\n🍽️ **Appetizers**: Hummus, Baba Ganoush, Falafel, Stuffed Grape Leaves, Muhammara, Labneh\n🍖 **Main Courses**: Shawarma, Kebabs, Moussaka, Lamb Tagine, Vegetarian Couscous, Grilled Salmon, Chicken Biryani, Falafel Wrap\n🍰 **Desserts**: Baklava, Kunafa, Turkish Delight, Umm Ali, Mamoul\n🥤 **Beverages**: Turkish Coffee, Mint Tea, Fresh Juices, Smoothies, Lemonade, Rose Water\n💨 **Hookah**: Classic Double Apple, Mint, Grape, Rose, Mixed Fruit, Premium Mix, Vanilla, Coconut\n🍟 **Sides**: Rice Pilaf, Grilled Vegetables, French Fries, Extra Hummus\n\nWhat would you like to know more about?",
        suggestions: ['Show appetizers', 'Show main courses', 'Show desserts', 'Show beverages', 'Show hookah options', 'Show sides', 'What are your popular items?']
      };
    }

    // Popular items
    if (message.includes('popular') || message.includes('best') || message.includes('recommend')) {
      const popularItems = getPopularItems();
      const popularList = popularItems.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)`).join('\n');
      return {
        response: `Our most popular items are:\n\n${popularList}\n\nThese are customer favorites! Would you like to add any of these to your order?`,
        suggestions: popularItems.map(item => `Add ${item.name}`)
      };
    }

    // Vegetarian options
    if (message.includes('vegetarian') || message.includes('vegan') || message.includes('plant')) {
      const vegItems = getVegetarianItems();
      const vegList = vegItems.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)`).join('\n');
      return {
        response: `We have excellent vegetarian options:\n\n${vegList}\n\nAll our vegetarian dishes are prepared with fresh, high-quality ingredients. Would you like to try any of these?`,
        suggestions: vegItems.map(item => `Add ${item.name}`)
      };
    }

    // Spicy options
    if (message.includes('spicy') || message.includes('hot') || message.includes('spice')) {
      const spicyItems = getSpicyItems();
      if (spicyItems.length > 0) {
        const spicyList = spicyItems.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)`).join('\n');
        return {
          response: `For those who love heat, try our spicy options:\n\n${spicyList}\n\nWe can adjust the spice level to your preference!`,
          suggestions: spicyItems.map(item => `Add ${item.name}`)
        };
      } else {
        return {
          response: "While we don't have many pre-spiced dishes, we can add extra spices to any dish according to your preference. Just let us know when ordering!",
          suggestions: ['Show me the menu', 'What are your popular items?']
        };
      }
    }

    // Search functionality
    if (message.includes('search') || message.includes('find')) {
      const searchTerm = message.replace(/search|find/i, '').trim();
      if (searchTerm) {
        const results = searchMenuItems(searchTerm);
        if (results.length > 0) {
          const resultList = results.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
          return {
            response: `Here's what I found for "${searchTerm}":\n\n${resultList}`,
            suggestions: results.map(item => `Add ${item.name}`)
          };
        } else {
          return {
            response: `I couldn't find any items matching "${searchTerm}". Try searching for something else or browse our menu categories.`,
            suggestions: ['Show me the menu', 'What are your popular items?']
          };
        }
      }
    }

    // Price range queries
    if (message.includes('under') && message.includes('dollar')) {
      const priceMatch = message.match(/\$?(\d+)/);
      if (priceMatch) {
        const maxPrice = parseInt(priceMatch[1]);
        const affordableItems = getItemsByPriceRange(0, maxPrice);
        const itemList = affordableItems.map(item => `• ${item.name} - $${item.price.toFixed(2)}`).join('\n');
        return {
          response: `Here are items under $${maxPrice}:\n\n${itemList}`,
          suggestions: affordableItems.map(item => `Add ${item.name}`)
        };
      }
    }

    // Quick preparation time
    if (message.includes('quick') || message.includes('fast') || message.includes('ready')) {
      const quickItems = getItemsByPreparationTime(15);
      const quickList = quickItems.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)`).join('\n');
      return {
        response: `Here are our quickest items (ready in 15 minutes or less):\n\n${quickList}`,
        suggestions: quickItems.map(item => `Add ${item.name}`)
      };
    }

    // Category-specific requests
    if (message.includes('appetizer') || message.includes('starter')) {
      const appetizers = getMenuItemsByCategory('appetizers');
      const appList = appetizers.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `Our appetizers are perfect to start your meal:\n\n${appList}`,
        suggestions: appetizers.map(item => `Add ${item.name}`)
      };
    }

    if (message.includes('main') || message.includes('entree') || message.includes('course')) {
      const mains = getMenuItemsByCategory('main_courses');
      const mainList = mains.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `Our main courses are the heart of our menu:\n\n${mainList}`,
        suggestions: mains.map(item => `Add ${item.name}`)
      };
    }

    if (message.includes('dessert') || message.includes('sweet')) {
      const desserts = getMenuItemsByCategory('desserts');
      const dessertList = desserts.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `End your meal with our delightful desserts:\n\n${dessertList}`,
        suggestions: desserts.map(item => `Add ${item.name}`)
      };
    }

    if (message.includes('drink') || message.includes('beverage') || message.includes('coffee') || message.includes('tea')) {
      const drinks = getMenuItemsByCategory('beverages');
      const drinkList = drinks.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `Quench your thirst with our beverages:\n\n${drinkList}`,
        suggestions: drinks.map(item => `Add ${item.name}`)
      };
    }

    if (message.includes('hookah') || message.includes('shisha')) {
      const hookahs = getMenuItemsByCategory('hookah');
      const hookahList = hookahs.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `Experience our premium hookah selection:\n\n${hookahList}\n\nAll hookahs come with premium tobacco and are prepared fresh for each order.`,
        suggestions: hookahs.map(item => `Add ${item.name}`)
      };
    }

    if (message.includes('side') || message.includes('accompaniment')) {
      const sides = getMenuItemsByCategory('sides');
      const sideList = sides.map(item => `• ${item.name} - $${item.price.toFixed(2)} (${item.preparationTime}min)\n  ${item.description}`).join('\n\n');
      return {
        response: `Perfect accompaniments to your meal:\n\n${sideList}`,
        suggestions: sides.map(item => `Add ${item.name}`)
      };
    }

    // Add to order with quantity
    if (message.includes('add') || message.includes('order')) {
      const allItems = getAllMenuItems();
      const requestedItem = allItems.find(item => 
        message.includes(item.name.toLowerCase()) ||
        item.name.toLowerCase().includes(message.split(' ').pop() || '')
      );

      if (requestedItem) {
        const quantity = message.match(/\d+/)?.[0] || '1';
        const qty = parseInt(quantity);
        
        const existingItem = this.currentOrder.find(orderItem => orderItem.item.id === requestedItem.id);
        if (existingItem) {
          existingItem.quantity += qty;
        } else {
          this.currentOrder.push({
            item: requestedItem,
            quantity: qty
          });
        }

        const total = this.calculateOrderTotal();
        const estimatedTime = this.calculateEstimatedTime();

        return {
          response: `Added ${qty}x ${requestedItem.name} to your order! Your current total is $${total.toFixed(2)}. Estimated preparation time: ${estimatedTime} minutes.`,
          suggestions: ['Show my order', 'Add more items', 'Place order', 'Clear order']
        };
      }
    }

    // Show current order
    if (message.includes('order') && (message.includes('show') || message.includes('current') || message.includes('what'))) {
      if (this.currentOrder.length === 0) {
        return {
          response: "Your order is currently empty. Would you like to see our menu to add some items?",
          suggestions: ['Show me the menu', 'What are your popular items?']
        };
      }

      const orderList = this.currentOrder.map(orderItem => 
        `${orderItem.quantity}x ${orderItem.item.name} - $${(orderItem.item.price * orderItem.quantity).toFixed(2)}`
      ).join('\n');
      
      const total = this.calculateOrderTotal();
      const estimatedTime = this.calculateEstimatedTime();

      return {
        response: `Your current order:\n\n${orderList}\n\n**Subtotal: $${total.toFixed(2)}**\n**Estimated preparation time: ${estimatedTime} minutes**`,
        suggestions: ['Place order', 'Add more items', 'Clear order', 'Modify order']
      };
    }

    // Place order
    if (message.includes('place') && message.includes('order')) {
      if (this.currentOrder.length === 0) {
        return {
          response: "Your order is empty. Please add some items before placing your order.",
          suggestions: ['Show me the menu', 'What are your popular items?']
        };
      }

      this.conversationContext.waitingFor = 'order_details';
      return {
        response: "Great! Let's complete your order. I need a few details:\n\n1. **Name for the order:**\n2. **Phone number:**\n3. **Pickup or delivery?**\n4. **Payment method:** (Cash, Card, or Online)\n\nPlease provide your name first:",
        suggestions: []
      };
    }

    // Reservation requests
    if (message.includes('reservation') || message.includes('book') || message.includes('table')) {
      this.conversationContext.waitingFor = 'reservation_details';
      return {
        response: "I'd be happy to help you make a reservation! Please provide:\n\n1. **Your name:**\n2. **Phone number:**\n3. **Email address:**\n4. **Date:**\n5. **Time:**\n6. **Number of guests:**\n\nLet's start with your name:",
        suggestions: []
      };
    }

    // Clear order
    if (message.includes('clear') && message.includes('order')) {
      this.currentOrder = [];
      return {
        response: "Your order has been cleared. Would you like to start a new order?",
        suggestions: ['Show me the menu', 'What are your popular items?']
      };
    }

    // Hours and location
    if (message.includes('hour') || message.includes('open') || message.includes('time')) {
      return {
        response: "Royal Lounge Hours:\n\nMonday - Thursday: 11:00 AM - 11:00 PM\nFriday - Saturday: 11:00 AM - 12:00 AM\nSunday: 12:00 PM - 10:00 PM\n\nWe're open for lunch, dinner, and late-night hookah sessions!",
        suggestions: ['Show me the menu', 'Make a reservation', 'Where are you located?']
      };
    }

    if (message.includes('location') || message.includes('address') || message.includes('where')) {
      return {
        response: "Royal Lounge is located at:\n\n123 Royal Street\nDowntown District\nCity, State 12345\n\nWe have plenty of parking available and are easily accessible by public transportation. We also offer delivery within a 5-mile radius.",
        suggestions: ['Show me the menu', 'What are your hours?', 'Make a reservation']
      };
    }

    // Delivery information
    if (message.includes('delivery') || message.includes('deliver')) {
      return {
        response: "We offer delivery within a 5-mile radius of our location!\n\n**Delivery Details:**\n• Minimum order: $15.00\n• Delivery fee: $3.99\n• Estimated delivery time: 30-45 minutes\n• Free delivery on orders over $50\n\nWould you like to place a delivery order?",
        suggestions: ['Show me the menu', 'Place delivery order', 'What are your hours?']
      };
    }

    // Payment information
    if (message.includes('payment') || message.includes('pay') || message.includes('card') || message.includes('cash')) {
      return {
        response: "We accept multiple payment methods:\n\n💳 **Credit/Debit Cards:** Visa, MasterCard, American Express\n💵 **Cash:** Exact change preferred\n📱 **Online Payment:** Through our secure payment system\n\nAll payments are processed securely. Tips are appreciated but not required.",
        suggestions: ['Show me the menu', 'Place order', 'Make a reservation']
      };
    }

    // Allergies and dietary restrictions
    if (message.includes('allergy') || message.includes('allergic') || message.includes('dietary')) {
      this.conversationContext.waitingFor = 'dietary_info';
      return {
        response: "We take allergies and dietary restrictions very seriously. Please let me know:\n\n1. **Any food allergies:**\n2. **Dietary restrictions:** (Vegetarian, Vegan, Gluten-free, etc.)\n3. **Spice preference:** (Mild, Medium, Hot)\n\nI'll help you find safe and delicious options!",
        suggestions: ['Show vegetarian options', 'Show gluten-free options', 'Show me the menu']
      };
    }

    // Thank you
    if (message.includes('thank') || message.includes('thanks')) {
      return {
        response: "You're very welcome! It's our pleasure to serve you at Royal Lounge. Enjoy your meal and hookah experience! 👑",
        suggestions: ['Show me the menu', 'Place another order']
      };
    }

    // Default response
    return {
      response: "I'm here to help you with your Royal Lounge experience! You can ask me about our menu, place an order, make a reservation, or get recommendations. What would you like to know?",
      suggestions: ['Show me the menu', 'What are your popular items?', 'I want to order', 'Make a reservation', 'What are your hours?']
    };
  }

  private handleContextualResponse(message: string): { response: string; suggestions?: string[] } {
    switch (this.conversationContext.waitingFor) {
      case 'order_details':
        return this.handleOrderDetails(message);
      case 'reservation_details':
        return this.handleReservationDetails(message);
      case 'dietary_info':
        return this.handleDietaryInfo(message);
      default:
        this.conversationContext.waitingFor = undefined;
        return this.generateResponse(message);
    }
  }

  private handleOrderDetails(message: string): { response: string; suggestions?: string[] } {
    // This is a simplified version - in a real app, you'd have more sophisticated parsing
    if (!this.conversationContext.customerName) {
      this.conversationContext.customerName = message;
      return {
        response: `Thanks, ${message}! Now please provide your phone number:`,
        suggestions: []
      };
    } else if (!this.conversationContext.customerPhone) {
      this.conversationContext.customerPhone = message;
      return {
        response: "Great! Is this for pickup or delivery?",
        suggestions: ['Pickup', 'Delivery']
      };
    } else if (!this.conversationContext.isDelivery) {
      const isDelivery = message.toLowerCase().includes('delivery');
      this.conversationContext.isDelivery = isDelivery;
      
      if (isDelivery) {
        return {
          response: "Please provide your delivery address:",
          suggestions: []
        };
      } else {
        return {
          response: "Perfect! How would you like to pay? (Cash, Card, or Online)",
          suggestions: ['Cash', 'Card', 'Online']
        };
      }
         } else if (this.conversationContext.isDelivery && !this.conversationContext.deliveryAddress) {
      this.conversationContext.deliveryAddress = message;
      return {
        response: "How would you like to pay? (Cash, Card, or Online)",
        suggestions: ['Cash', 'Card', 'Online']
      };
    } else {
      // Complete the order
      const order = this.createOrder(message);
      this.conversationContext = {};
      
      return {
        response: `🎉 Order placed successfully! Your order number is **${order.id}**\n\nTotal: $${order.total.toFixed(2)}\nEstimated pickup time: ${order.estimatedPickupTime?.toLocaleTimeString()}\n\nYour order is being prepared. We'll call you when it's ready!`,
        suggestions: ['Show me the menu', 'Place another order', 'Thank you']
      };
    }
  }

  private handleReservationDetails(message: string): { response: string; suggestions?: string[] } {
    // Simplified reservation handling
    const reservation = this.createReservation(message);
    this.conversationContext = {};
    
    return {
      response: `📅 Reservation confirmed! Your reservation number is **${reservation.id}**\n\nDate: ${reservation.date.toLocaleDateString()}\nTime: ${reservation.time}\nParty Size: ${reservation.partySize}\n\nWe'll call you to confirm the day before. Thank you for choosing Royal Lounge!`,
      suggestions: ['Show me the menu', 'Make another reservation', 'Thank you']
    };
  }

  private handleDietaryInfo(message: string): { response: string; suggestions?: string[] } {
    // Store dietary preferences
    this.customerPreferences.dietaryRestrictions.push(message);
    this.conversationContext = {};
    
    return {
      response: "Thank you for sharing your dietary information! I'll keep this in mind for future recommendations. Here are some safe options for you:",
      suggestions: ['Show vegetarian options', 'Show gluten-free options', 'Show me the menu']
    };
  }

  private calculateOrderTotal(): number {
    const subtotal = this.currentOrder.reduce((sum, orderItem) => 
      sum + (orderItem.item.price * orderItem.quantity), 0
    );
    const tax = subtotal * 0.08; // 8% tax
    const tip = subtotal * 0.15; // 15% tip
    return subtotal + tax + tip;
  }

  private calculateEstimatedTime(): number {
    if (this.currentOrder.length === 0) return 0;
    
    const maxPrepTime = Math.max(...this.currentOrder.map(item => item.item.preparationTime || 0));
    return Math.min(maxPrepTime + 5, 45); // Add 5 minutes buffer, max 45 minutes
  }

  private createOrder(paymentMethod: string): Order {
    const subtotal = this.currentOrder.reduce((sum, orderItem) => 
      sum + (orderItem.item.price * orderItem.quantity), 0
    );
    const tax = subtotal * 0.08;
    const tip = subtotal * 0.15;
    const total = subtotal + tax + tip;
    
    const estimatedPickupTime = new Date();
    estimatedPickupTime.setMinutes(estimatedPickupTime.getMinutes() + this.calculateEstimatedTime());

    const order: Order = {
      id: `ORD-${Date.now()}`,
      items: [...this.currentOrder],
      total,
      subtotal,
      tax,
      tip,
      status: 'confirmed',
      timestamp: new Date(),
      estimatedPickupTime,
      customerName: this.conversationContext.customerName,
      customerPhone: this.conversationContext.customerPhone,
      paymentMethod: paymentMethod.toLowerCase() as 'cash' | 'card' | 'online',
      deliveryAddress: this.conversationContext.deliveryAddress,
      isDelivery: this.conversationContext.isDelivery || false
    };

    this.orderHistory.push(order);
    this.currentOrder = [];
    
    return order;
  }

  private createReservation(details: string): Reservation {
    const reservation: Reservation = {
      id: `RES-${Date.now()}`,
      customerName: "John Doe", // In real app, parse from details
      customerPhone: "(555) 123-4567",
      customerEmail: "customer@example.com",
      date: new Date(),
      time: "7:00 PM",
      partySize: 2,
      status: 'confirmed',
      timestamp: new Date()
    };

    this.reservations.push(reservation);
    return reservation;
  }

  public processMessage(userMessage: string): ChatMessage {
    const { response, suggestions } = this.generateResponse(userMessage);
    
    return {
      id: Date.now().toString(),
      type: 'bot',
      content: response,
      timestamp: new Date(),
      suggestions
    };
  }

  public getCurrentOrder(): OrderItem[] {
    return [...this.currentOrder];
  }

  public getOrderHistory(): Order[] {
    return [...this.orderHistory];
  }

  public getReservations(): Reservation[] {
    return [...this.reservations];
  }

  public getCustomerPreferences(): CustomerPreferences {
    return { ...this.customerPreferences };
  }
}

export const chatbot = new RoyalLoungeChatbot();
