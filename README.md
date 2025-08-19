# 🧮 Awesome Calculator

A modern, feature-rich calculator built with React, Vite, and Tailwind CSS. This calculator provides a sleek glassmorphism design with smooth animations, keyboard support, and calculation history.

## ✨ Features

- 🎨 **Modern Glassmorphism Design** - Beautiful gradient backgrounds with backdrop blur effects
- 🔢 **Full Calculator Functionality** - Basic arithmetic operations with scientific functions
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- ⌨️ **Keyboard Support** - Type naturally with full keyboard integration
- 📊 **Calculation History** - Track your last 10 calculations with a sliding history panel
- 🧮 **Scientific Operations** - Square root, square, reciprocal, percentage, and sign change
- 🎯 **Smart Input Handling** - Decimal point management and error prevention
- 🌈 **Color-Coded Buttons** - Visual distinction between numbers, operations, and special functions
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd awesome-calculator
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
awesome-calculator/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Calculator.jsx      # Main calculator container
│   │   ├── Display.jsx         # Calculator display component
│   │   ├── ButtonGrid.jsx      # Button layout component
│   │   ├── Button.jsx          # Reusable button component
│   │   └── History.jsx         # History panel component
│   ├── hooks/
│   │   ├── useCalculator.js    # Calculator logic hook
│   │   └── useKeyboard.js      # Keyboard support hook
│   ├── utils/
│   │   └── calculatorUtils.js  # Mathematical operations
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind imports
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎮 Usage

### Basic Operations

- **Numbers (0-9):** Click number buttons or type on keyboard
- **Operations (+, -, ×, ÷):** Click operation buttons or use keyboard shortcuts
- **Equals (=):** Press equals button or Enter key
- **Decimal (.):** Add decimal points to numbers

### Special Functions

- **%:** Convert to percentage (divide by 100)
- **√:** Square root of current number
- **x²:** Square the current number
- **1/x:** Calculate reciprocal (1 divided by current number)
- **±:** Change sign of current number

### Clear Functions

- **AC (All Clear):** Reset calculator completely
- **CE (Clear Entry):** Clear current display only
- **⌫ (Backspace):** Delete last entered digit

### Keyboard Shortcuts

| Key             | Function          |
| --------------- | ----------------- |
| `0-9`           | Number input      |
| `+ - * /`       | Basic operations  |
| `Enter` or `=`  | Calculate result  |
| `.`             | Decimal point     |
| `Escape` or `c` | Clear all         |
| `Backspace`     | Delete last digit |

## 🛠️ Built With

- **[React](https://reactjs.org/)** - Frontend framework
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[PostCSS](https://postcss.org/)** - CSS processor

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🎨 Design Features

### Color Scheme

- **Numbers:** Dark gray with subtle hover effects
- **Basic Operations:** Blue to purple gradient
- **Equals:** Green to emerald gradient
- **Special Functions:** Orange to red gradient
- **Clear/Delete:** Special red variants

### Animations

- **Button Hover:** Scale and shadow effects
- **Button Press:** Scale down animation
- **History Panel:** Smooth slide in/out
- **Background:** Gradient transitions

## 🔧 Customization

### Modifying Colors

Edit the button variants in `src/components/Button.jsx`:

```javascript
const variants = {
  number: "bg-gray-800 hover:bg-gray-700 text-white",
  operation:
    "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white",
  // ... other variants
};
```

### Adding New Functions

1. Add the function logic in `src/hooks/useCalculator.js`
2. Create a new button in `src/components/ButtonGrid.jsx`
3. Update keyboard shortcuts in `src/hooks/useKeyboard.js`

## 🐛 Known Issues

- Division by zero returns 0 (could be enhanced to show error)
- Very large numbers may display in scientific notation
- History is cleared on page refresh (could be enhanced with localStorage)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👏 Acknowledgments

- Design inspired by modern calculator apps
- Glassmorphism effects using CSS backdrop-filter
- Icons from Heroicons
- Color gradients inspired by modern UI trends

## 🌟 Show Your Support

If you like this project, please give it a ⭐ on GitHub!
