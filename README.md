# 🧮 Modern Calculator

A beautiful, fully-functional calculator built with HTML, CSS, and JavaScript featuring memory functions, modern design, and smooth animations.

## ✨ Features

### Basic Operations
- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- ➗ Division
- 📊 Modulo (%)

### Memory Functions
- **MC** (Memory Clear) - Clears stored memory
- **MR** (Memory Recall) - Retrieves stored value
- **M+** (Memory Add) - Adds current value to memory
- **M-** (Memory Subtract) - Subtracts current value from memory

### Special Features
- 🔄 Clear (C) - Resets calculator
- ⌫ Backspace - Deletes last digit
- 🔢 Decimal point support
- 🎯 Chain calculations
- ⚠️ Division by zero error handling
- 💾 Visual memory indicator

## 🎨 Design Features

- **Modern Gradient Background** - Purple to violet gradient
- **Glassmorphism Effect** - Semi-transparent calculator body
- **Smooth Animations** - Button hover and press effects
- **Color-Coded Buttons**
  - 🟠 Orange/Yellow - Memory functions
  - 🟣 Purple - Operators
  - 🔴 Red - Clear button
  - 🔵 Blue - Equals button
  - ⚪ White - Number buttons
- **Responsive Design** - Works on all screen sizes

## 📁 Project Structure

```
calculator-project/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Calculator logic and functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, Notepad++)

### Installation

1. **Clone or Download** the project files
   ```bash

2. **Navigate** to the project folder
   ```bash
   cd calculator-project
   ```

3. **Open** `index.html` in your web browser
   - Double-click the file, or
   - Right-click → Open with → Your Browser, or
   - Use Live Server extension in VS Code

## 💻 Usage

### Basic Calculations
1. Click number buttons to enter values
2. Click an operator (+, -, ×, ÷, %)
3. Enter the second number
4. Press `=` to see the result

### Using Memory Functions
1. **Store a value**:
   - Calculate or enter a number (e.g., 100)
   - Press `M+` to add it to memory
   
2. **Recall stored value**:
   - Press `MR` to display the memory value
   
3. **Add to memory**:
   - Enter a new number
   - Press `M+` to add it to existing memory
   
4. **Subtract from memory**:
   - Enter a number
   - Press `M-` to subtract from memory
   
5. **Clear memory**:
   - Press `MC` to reset memory to 0

### Example Workflow
```
1. Enter: 50
2. Press: M+        (Memory now: 50)
3. Enter: 30
4. Press: M+        (Memory now: 80)
5. Press: MR        (Display: 80)
6. Press: MC        (Memory cleared)
```

## 🛠️ Customization

### Change Colors
Edit the gradient values in `style.css`:

```css
/* Background gradient */
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Button colors */
.button.operator {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adjust Button Size
Modify padding in `style.css`:

```css
.button {
    padding: 20px;  /* Change this value */
    font-size: 18px;
}
```

### Add New Functions
Add buttons in `index.html` and handle them in `script.js`:

```javascript
if (value === 'YOUR_BUTTON') {
    // Your logic here
}
```

## 🐛 Known Issues

- None currently reported

## 🔧 Troubleshooting

**Calculator not displaying?**
- Ensure all three files (HTML, CSS, JS) are in the same folder
- Check browser console (F12) for errors

**Memory not working?**
- Make sure JavaScript is enabled in your browser
- Check that script.js is properly linked

**Styles not applying?**
- Verify style.css is in the same folder as index.html
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Keyboard support
- [ ] Calculation history
- [ ] Scientific calculator mode
- [ ] Theme switcher (light/dark mode)
- [ ] Sound effects
- [ ] Export calculation results
- [ ] Responsive mobile optimizations


## 👨‍💻 Author

Created ❤️ by Jayhind yadav

## 🙏 Acknowledgments

- Design inspiration from modern calculator apps
- Color gradients from UI Gradients
- Icons and fonts from system defaults

## 📞 Contact

For questions or feedback:
- Email:yadavjayhind692@gmail.com

**Happy Calculating! 🎉**
