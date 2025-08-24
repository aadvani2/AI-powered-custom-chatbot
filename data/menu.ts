export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  allergens?: string[];
  spicy?: boolean;
  vegetarian?: boolean;
  popular?: boolean;
  available?: boolean;
  preparationTime?: number; // in minutes
  calories?: number;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    name: "Appetizers",
    items: [
      {
        id: "app1",
        name: "Hummus with Pita",
        description: "Creamy chickpea dip served with warm pita bread",
        price: 8.99,
        category: "appetizers",
        vegetarian: true,
        popular: true,
        preparationTime: 5,
        calories: 280
      },
      {
        id: "app2",
        name: "Baba Ganoush",
        description: "Smoky roasted eggplant dip with tahini",
        price: 9.99,
        category: "appetizers",
        vegetarian: true,
        preparationTime: 8,
        calories: 220
      },
      {
        id: "app3",
        name: "Falafel Plate",
        description: "Crispy chickpea fritters with tahini sauce",
        price: 12.99,
        category: "appetizers",
        vegetarian: true,
        popular: true,
        preparationTime: 12,
        calories: 450
      },
      {
        id: "app4",
        name: "Stuffed Grape Leaves",
        description: "Rice and herbs wrapped in grape leaves",
        price: 10.99,
        category: "appetizers",
        vegetarian: true,
        preparationTime: 6,
        calories: 180
      },
      {
        id: "app5",
        name: "Muhammara",
        description: "Roasted red pepper and walnut dip",
        price: 11.99,
        category: "appetizers",
        vegetarian: true,
        preparationTime: 10,
        calories: 320
      },
      {
        id: "app6",
        name: "Labneh",
        description: "Thick strained yogurt with olive oil and za'atar",
        price: 7.99,
        category: "appetizers",
        vegetarian: true,
        preparationTime: 3,
        calories: 150
      }
    ]
  },
  {
    name: "Main Courses",
    items: [
      {
        id: "main1",
        name: "Shawarma Plate",
        description: "Marinated chicken or beef with rice and vegetables",
        price: 18.99,
        category: "main_courses",
        popular: true,
        preparationTime: 15,
        calories: 650
      },
      {
        id: "main2",
        name: "Kebab Platter",
        description: "Mixed grilled kebabs with rice and grilled vegetables",
        price: 22.99,
        category: "main_courses",
        popular: true,
        preparationTime: 20,
        calories: 780
      },
      {
        id: "main3",
        name: "Moussaka",
        description: "Layered eggplant with ground beef and béchamel sauce",
        price: 19.99,
        category: "main_courses",
        preparationTime: 25,
        calories: 720
      },
      {
        id: "main4",
        name: "Vegetarian Couscous",
        description: "Steamed couscous with seasonal vegetables",
        price: 16.99,
        category: "main_courses",
        vegetarian: true,
        preparationTime: 18,
        calories: 420
      },
      {
        id: "main5",
        name: "Lamb Tagine",
        description: "Slow-cooked lamb with prunes and almonds",
        price: 24.99,
        category: "main_courses",
        popular: true,
        preparationTime: 30,
        calories: 850
      },
      {
        id: "main6",
        name: "Grilled Salmon",
        description: "Fresh salmon with Mediterranean herbs and lemon",
        price: 26.99,
        category: "main_courses",
        preparationTime: 22,
        calories: 580
      },
      {
        id: "main7",
        name: "Chicken Biryani",
        description: "Aromatic rice with tender chicken and spices",
        price: 20.99,
        category: "main_courses",
        spicy: true,
        preparationTime: 28,
        calories: 680
      },
      {
        id: "main8",
        name: "Falafel Wrap",
        description: "Crispy falafel in pita with fresh vegetables",
        price: 14.99,
        category: "main_courses",
        vegetarian: true,
        preparationTime: 10,
        calories: 520
      }
    ]
  },
  {
    name: "Desserts",
    items: [
      {
        id: "dessert1",
        name: "Baklava",
        description: "Layered phyllo pastry with honey and nuts",
        price: 8.99,
        category: "desserts",
        popular: true,
        preparationTime: 5,
        calories: 320
      },
      {
        id: "dessert2",
        name: "Kunafa",
        description: "Sweet cheese pastry soaked in syrup",
        price: 9.99,
        category: "desserts",
        preparationTime: 8,
        calories: 450
      },
      {
        id: "dessert3",
        name: "Turkish Delight",
        description: "Rose-flavored gelatinous confection",
        price: 6.99,
        category: "desserts",
        preparationTime: 3,
        calories: 180
      },
      {
        id: "dessert4",
        name: "Umm Ali",
        description: "Egyptian bread pudding with nuts and cream",
        price: 7.99,
        category: "desserts",
        preparationTime: 12,
        calories: 380
      },
      {
        id: "dessert5",
        name: "Mamoul",
        description: "Date-filled semolina cookies",
        price: 5.99,
        category: "desserts",
        vegetarian: true,
        preparationTime: 4,
        calories: 220
      }
    ]
  },
  {
    name: "Beverages",
    items: [
      {
        id: "drink1",
        name: "Turkish Coffee",
        description: "Traditional strong coffee served in a cezve",
        price: 4.99,
        category: "beverages",
        popular: true,
        preparationTime: 5,
        calories: 5
      },
      {
        id: "drink2",
        name: "Mint Tea",
        description: "Fresh mint tea with honey",
        price: 3.99,
        category: "beverages",
        preparationTime: 3,
        calories: 15
      },
      {
        id: "drink3",
        name: "Ayran",
        description: "Refreshing yogurt drink with salt",
        price: 3.99,
        category: "beverages",
        preparationTime: 2,
        calories: 80
      },
      {
        id: "drink4",
        name: "Fresh Juice",
        description: "Orange, apple, or pomegranate juice",
        price: 5.99,
        category: "beverages",
        preparationTime: 4,
        calories: 120
      },
      {
        id: "drink5",
        name: "Smoothies",
        description: "Mango, strawberry, or mixed berry smoothie",
        price: 7.99,
        category: "beverages",
        preparationTime: 6,
        calories: 180
      },
      {
        id: "drink6",
        name: "Lemonade",
        description: "Fresh squeezed lemonade with mint",
        price: 4.99,
        category: "beverages",
        preparationTime: 4,
        calories: 90
      },
      {
        id: "drink7",
        name: "Rose Water",
        description: "Refreshing rose water with honey",
        price: 3.99,
        category: "beverages",
        preparationTime: 2,
        calories: 25
      }
    ]
  },
  {
    name: "Hookah",
    items: [
      {
        id: "hookah1",
        name: "Classic Double Apple",
        description: "Traditional double apple flavor",
        price: 15.99,
        category: "hookah",
        popular: true,
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah2",
        name: "Mint",
        description: "Refreshing mint flavor",
        price: 15.99,
        category: "hookah",
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah3",
        name: "Grape",
        description: "Sweet grape flavor",
        price: 15.99,
        category: "hookah",
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah4",
        name: "Rose",
        description: "Elegant rose flavor",
        price: 16.99,
        category: "hookah",
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah5",
        name: "Mixed Fruit",
        description: "Blend of tropical fruits",
        price: 16.99,
        category: "hookah",
        popular: true,
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah6",
        name: "Premium Mix",
        description: "Special house blend",
        price: 18.99,
        category: "hookah",
        popular: true,
        preparationTime: 10,
        calories: 0
      },
      {
        id: "hookah7",
        name: "Vanilla",
        description: "Smooth vanilla flavor",
        price: 15.99,
        category: "hookah",
        preparationTime: 8,
        calories: 0
      },
      {
        id: "hookah8",
        name: "Coconut",
        description: "Tropical coconut flavor",
        price: 16.99,
        category: "hookah",
        preparationTime: 8,
        calories: 0
      }
    ]
  },
  {
    name: "Sides",
    items: [
      {
        id: "side1",
        name: "Rice Pilaf",
        description: "Fragrant basmati rice with herbs",
        price: 4.99,
        category: "sides",
        vegetarian: true,
        preparationTime: 12,
        calories: 220
      },
      {
        id: "side2",
        name: "Grilled Vegetables",
        description: "Seasonal vegetables with olive oil",
        price: 6.99,
        category: "sides",
        vegetarian: true,
        preparationTime: 15,
        calories: 180
      },
      {
        id: "side3",
        name: "French Fries",
        description: "Crispy golden fries",
        price: 5.99,
        category: "sides",
        vegetarian: true,
        preparationTime: 8,
        calories: 350
      },
      {
        id: "side4",
        name: "Hummus Extra",
        description: "Additional hummus serving",
        price: 3.99,
        category: "sides",
        vegetarian: true,
        preparationTime: 3,
        calories: 140
      }
    ]
  }
];

export const getAllMenuItems = (): MenuItem[] => {
  return menuData.flatMap(category => category.items);
};

export const getMenuItemsByCategory = (category: string): MenuItem[] => {
  const categoryData = menuData.find(cat => 
    cat.name.toLowerCase().includes(category.toLowerCase()) ||
    cat.items.some(item => item.category.toLowerCase().includes(category.toLowerCase()))
  );
  return categoryData?.items || [];
};

export const getPopularItems = (): MenuItem[] => {
  return getAllMenuItems().filter(item => item.popular);
};

export const getVegetarianItems = (): MenuItem[] => {
  return getAllMenuItems().filter(item => item.vegetarian);
};

export const getSpicyItems = (): MenuItem[] => {
  return getAllMenuItems().filter(item => item.spicy);
};

export const searchMenuItems = (query: string): MenuItem[] => {
  const searchTerm = query.toLowerCase();
  return getAllMenuItems().filter(item => 
    item.name.toLowerCase().includes(searchTerm) ||
    item.description.toLowerCase().includes(searchTerm) ||
    item.category.toLowerCase().includes(searchTerm)
  );
};

export const getItemsByPriceRange = (minPrice: number, maxPrice: number): MenuItem[] => {
  return getAllMenuItems().filter(item => 
    item.price >= minPrice && item.price <= maxPrice
  );
};

export const getItemsByPreparationTime = (maxTime: number): MenuItem[] => {
  return getAllMenuItems().filter(item => 
    item.preparationTime && item.preparationTime <= maxTime
  );
};
