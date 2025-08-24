# Royal Lounge - AI-Powered Chatbot

A sophisticated AI chatbot for Royal Lounge restaurant and hookah lounge, designed to help customers explore the menu, get recommendations, and place orders seamlessly.

## 🏰 Features

### Core Functionality
- **Menu Exploration**: Browse appetizers, main courses, desserts, beverages, and hookah options
- **Smart Recommendations**: Get personalized suggestions based on popular items and dietary preferences
- **Order Management**: Add items to cart, view current order, and place orders
- **Dietary Accommodations**: Filter vegetarian options and handle special dietary requests
- **Real-time Chat**: Interactive conversation with typing indicators and suggestion buttons

### Menu Categories
- **Appetizers**: Hummus, Baba Ganoush, Falafel, Stuffed Grape Leaves
- **Main Courses**: Shawarma, Kebabs, Moussaka, Lamb Tagine, Vegetarian Couscous
- **Desserts**: Baklava, Kunafa, Turkish Delight
- **Beverages**: Turkish Coffee, Mint Tea, Fresh Juices, Smoothies
- **Hookah**: Classic Double Apple, Mint, Grape, Rose, Mixed Fruit, Premium Mix

### User Experience
- **Beautiful UI**: Royal-themed design with elegant gradients and typography
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Quick Actions**: One-click buttons for common actions
- **Order Tracking**: Real-time order status and history
- **Business Information**: Hours, location, and contact details

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd royal-lounge-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom royal theme
- **Icons**: Lucide React
- **State Management**: React Hooks
- **AI Logic**: Custom chatbot implementation

## 📁 Project Structure

```
royal-lounge-chatbot/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── ChatInterface.tsx  # Main chat interface
│   └── ChatMessage.tsx    # Individual message component
├── data/                  # Data and types
│   └── menu.ts           # Menu data and interfaces
├── lib/                   # Utility functions
│   └── chatbot.ts        # Chatbot logic and AI responses
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## 🎯 Usage Examples

### Chat Commands
- `"Show me the menu"` - Display all menu categories
- `"What are your popular items?"` - Get customer favorites
- `"I want vegetarian options"` - Filter vegetarian dishes
- `"Add Shawarma Plate"` - Add item to order
- `"Show my order"` - View current cart
- `"Place order"` - Complete the order
- `"What are your hours?"` - Get business hours
- `"Where are you located?"` - Get address and directions

### Quick Actions
- **Menu** - Browse the full menu
- **Popular** - See customer favorites
- **My Order** - View current cart

## 🎨 Customization

### Adding New Menu Items
Edit `data/menu.ts` to add new items:

```typescript
{
  id: "new-item",
  name: "New Dish",
  description: "Description of the dish",
  price: 15.99,
  category: "main_courses",
  vegetarian: false,
  popular: false
}
```

### Modifying Chatbot Responses
Update the `generateResponse` method in `lib/chatbot.ts` to customize AI responses.

### Styling Changes
Modify `tailwind.config.js` and `app/globals.css` to adjust the royal theme colors and styling.

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_RESTAURANT_NAME=Royal Lounge
NEXT_PUBLIC_PHONE_NUMBER=(555) 123-4567
NEXT_PUBLIC_ADDRESS=123 Royal Street
```

### Business Information
Update business details in:
- `app/page.tsx` - Header and footer information
- `lib/chatbot.ts` - Hours, location, and contact info

## 📱 Responsive Design

The chatbot is fully responsive and optimized for:
- **Desktop**: Full-featured interface with sidebar information
- **Tablet**: Adaptive layout with collapsible sections
- **Mobile**: Touch-friendly interface with optimized spacing

## 🎭 Royal Theme

The application features a sophisticated royal theme with:
- **Color Palette**: Gold, orange, and deep brown gradients
- **Typography**: Playfair Display for headings, Inter for body text
- **Icons**: Crown and royal-themed icons throughout
- **Animations**: Smooth transitions and typing indicators

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- **Email**: support@royallounge.com
- **Phone**: (555) 123-4567
- **Hours**: Monday-Sunday, 11:00 AM - 12:00 AM

---

**Royal Lounge** - Where every experience is fit for royalty 👑
