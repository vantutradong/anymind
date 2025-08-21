# AnyX Chat Application

A real-time chat application built with React, TypeScript, Vite, Tailwind CSS, and Apollo GraphQL Client.

## 🚀 Features

- **Real-time Chat**: Send and receive messages in multiple channels
- **User Selection**: Choose from 3 predefined users (Joyse, Sam, Russell)
- **Channel Support**: Switch between 3 channels (General, Technology, LGTM)
- **Message Persistence**: Draft messages are saved to localStorage
- **Error Handling**: Robust error handling with retry mechanism for failed messages
- **Message Pagination**: Load more historical messages with "Read more" button
- **Responsive Design**: Works on desktop and mobile devices
- **Professional UI**: Clean, modern interface with Tailwind CSS

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **GraphQL**: Apollo Client
- **State Management**: React hooks + localStorage
- **Code Quality**: ESLint, TypeScript strict mode

## 📋 Requirements Implemented

✅ **Must Use**: React, Tailwind CSS, and @apollo/client  
✅ **Single Page Application**: Users can chat with others  
✅ **User Selection**: Choose username from 3 options (top-left)  
✅ **Channel Selection**: Choose channel from 3 options (left sidebar)  
✅ **Message Display**: Latest messages shown after channel selection  
✅ **Load More**: "Read more" button for pagination  
✅ **Error Handling**: Frontend handles unsent messages with retry  
✅ **Persistence**: Text editor content persists on page refresh  

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd anyx-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── UserSelector.tsx # User selection component
│   ├── ChannelList.tsx  # Channel list sidebar
│   ├── ChatArea.tsx     # Main chat interface
│   └── MessageItem.tsx  # Individual message component
├── graphql/            # GraphQL configuration
│   ├── client.ts       # Apollo Client setup
│   ├── queries.ts      # GraphQL queries
│   └── mutations.ts    # GraphQL mutations
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── dateUtils.ts    # Date formatting utilities
│   └── messageUtils.ts # Message handling utilities
├── constants/          # Application constants
│   └── index.ts
└── App.tsx            # Main application component
```

## 🎯 Key Features Explained

### User & Channel Selection
- Select from 3 users: Joyse, Sam, Russell
- Choose from 3 channels: General, Technology, LGTM
- Selections persist across page refreshes

### Message Management
- Real-time message display
- Automatic scrolling to latest messages
- Message timestamps with proper formatting
- Support for long messages with proper word wrapping

### Error Handling
- Failed messages are tracked and can be retried
- Network errors are gracefully handled
- User-friendly error messages

### Performance Optimizations
- Efficient re-rendering with React.memo and useCallback
- Proper cleanup of effects and subscriptions
- Optimistic UI updates for better user experience

## 🔧 API Integration

The application integrates with the GraphQL API at:
- **Endpoint**: `https://angular-test-backend-yc4c5cvnnq-an.a.run.app/graphql`
- **Playground**: `https://angular-test-backend-yc4c5cvnnq-an.a.run.app/graphiql`

### Available Operations:
- `fetchLatestMessages(channelId)` - Get latest messages for a channel
- `fetchMoreMessages(channelId, messageId)` - Load more historical messages
- `postMessage(channelId, text, userId)` - Send a new message

## 🎨 Design Improvements

- **Enhanced UX**: Smooth animations and transitions
- **Better Visual Hierarchy**: Clear distinction between different UI elements
- **Improved Accessibility**: Proper ARIA labels and keyboard navigation
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Loading States**: Visual feedback during API calls

## 🧪 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## 🤝 Architecture Decisions

### Component Design
- **Single Responsibility**: Each component has a clear, focused purpose
- **Props Interface**: Strongly typed props with TypeScript interfaces
- **Composition over Inheritance**: Favor component composition for flexibility

### State Management
- **Local State**: React hooks for component-specific state
- **Persistent State**: localStorage for user preferences and draft messages
- **Server State**: Apollo Client for GraphQL data management

### Error Handling Strategy
- **Graceful Degradation**: App continues to function even with partial failures
- **User Feedback**: Clear error messages and recovery options
- **Retry Mechanism**: Failed messages can be easily retried

### Performance Considerations
- **Memoization**: Prevent unnecessary re-renders
- **Code Splitting**: Potential for lazy loading (ready for future scaling)
- **Bundle Optimization**: Vite's efficient bundling and tree-shaking

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Considerations

- Input sanitization for message content
- XSS prevention through proper escaping
- CSRF protection through GraphQL design
- Content Security Policy ready

---

**Built with ❤️ by [Tu Nguyen] for AnyMind Group**
