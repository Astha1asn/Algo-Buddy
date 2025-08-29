# DSA Instructor Chatbot

An interactive AI-powered chatbot interface designed specifically for Data Structures and Algorithms learning, built with React, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

### 🤖 AI-Powered DSA Assistant
- Specialized in Data Structures and Algorithms
- Provides step-by-step solutions and explanations
- Offers code examples in multiple programming languages
- Rudely deflects non-DSA questions to keep focus

### 🎨 Beautiful UI/UX
- Modern, responsive design with shadcn/ui components
- Smooth animations and micro-interactions
- Perfect contrast ratios for accessibility
- Mobile-first responsive design

### 🌗 Theme Support
- Full light/dark theme toggle
- System preference detection
- Persistent theme settings
- Smooth theme transitions

### 💬 Advanced Chat Features
- Real-time messaging with typing indicators
- Code syntax highlighting
- Language preference selection
- Message timestamps
- Scroll to latest message

### 📚 Chat History Management
- Complete chat history with Redux state management
- Session-based organization
- Delete individual sessions or clear all history
- Persistent storage across browser sessions

### 🔧 Language Support
- Multi-language code examples (Python, Java, C++, C, JavaScript, Go, Rust, Swift)
- Automatic language preference detection
- Interactive language selector modal
- Popular languages highlighted

### 📱 Responsive Design
- Mobile-optimized interface
- Tablet and desktop layouts
- Touch-friendly interactions
- Proper keyboard navigation

## Tech Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **Google Generative AI (Gemini)** for AI responses
- **Lucide React** for icons
- **Vite** for development and building

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google AI (Gemini) API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Algo-buddy
cd Project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
create .env file
```

4. Add your Gemini API key to `.env`:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

## Usage

### Basic Chat
1. Open the application
2. Type your DSA-related question in the input field
3. Press Enter or click Send
4. Get detailed explanations and code examples

### Language Selection
1. Click the code icon (</>) in the input field
2. Select your preferred programming language
3. Future code examples will use your selected language

### Managing History
1. Click "History" in the header to view all chat sessions
2. Click on any session to resume that conversation
3. Delete individual sessions or clear all history
4. Sessions are automatically saved and restored

### Theme Toggle
- Click Dark/Light mode on side navigation bar to toggle between light and dark themes
- Theme preference is automatically saved



## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Google Generative AI](https://ai.google.dev/) for the powerful AI capabilities
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the icon system