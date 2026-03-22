# Atelier Chat - Frontend

A modern, real-time chat application built with React and Vite.

## Features

- ✅ **Modern UI/UX** - Beautiful design inspired by editorial aesthetics
- ✅ **Dark Mode** - Fully supported with smooth transitions
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile
- ✅ **Real-Time Communication** - Socket.io integration
- ✅ **Multiple Pages** - Login, Chat Dashboard, Video Call, User Profile
- ✅ **Authentication** - JWT-based authentication
- ✅ **Video Calls** - WebRTC integration
- ✅ **Message Features** - Ephemeral messages, read receipts, typing indicators
- ✅ **Group & Private Chats** - Support for both room types

## Tech Stack

- **Runtime:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Fonts:** Manrope & Inter
- **Icons:** Material Symbols Outlined
- **API:** REST + Socket.io
- **Backend:** Node.js + Express (separate repository)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/wacvcrcz/chat-frontend.git
   cd chat-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your backend API URL:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

The application will start on `http://localhost:5173`

## Pages

### Login Page
- User registration and login
- Social login options (Google, GitHub)
- Dark mode toggle
- Responsive design

### Chat Dashboard
- Room list with online/offline status
- Real-time messaging
- Typing indicators
- Message delivery confirmations
- Ephemeral messages with auto-deletion
- Read receipts
- Message reactions
- Video/audio call buttons

### Video Call
- Full-screen video interface
- Picture-in-picture mode
- Call controls (mute, camera, share screen)
- Side activity tray (chat, add participant, notes)

### User Profile
- Profile information
- Media & files gallery
- Notification settings
- Privacy & security options
- Account management

## Project Structure

```
chat-frontend/
├── src/
│   ├── components/        # Reusable components
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── ChatDashboard.jsx
│   │   ├── VideoCall.jsx
│   │   └── UserProfile.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── package.json
```

## Design System

### Colors
- **Primary:** Indigo (#4F46E5)
- **Surface:** Slate scale
- **Tertiary:** Teal/Accent
- **Error:** Red
- **Typography:** Slate/White

### Typography
- **Headline Font:** Manrope (bold, display)
- **Body Font:** Inter (regular, medium)

### Components
- **Glass Panels:** Backdrop blur effects
- **Rounded Corners:** Soft, modern feel
- **Shadows:** Subtle depth
- **Gradients:** Primary color gradients

## API Integration

The frontend connects to the backend API at `http://localhost:3000/api`.

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user
- `PATCH /auth/me` - Update profile
- `POST /auth/logout` - Logout

### Room Endpoints
- `GET /rooms` - List user's rooms
- `GET /rooms/:id` - Get room details
- `POST /rooms` - Create room
- `POST /rooms/private` - Create private chat
- `POST /rooms/:id/participants` - Add participant
- `DELETE /rooms/:id/participants/:userId` - Remove participant
- `POST /rooms/:id/leave` - Leave room

### Message Endpoints
- `GET /messages/:roomId/messages` - Get messages
- `POST /messages/:roomId/messages` - Send message
- `POST /messages/mark-read` - Mark as read
- `POST /messages/messages/:id/reactions` - Add reaction
- `DELETE /messages/messages/:id/reactions/:emoji` - Remove reaction
- `DELETE /messages/messages/:id` - Delete message

### WebSocket Events
- `auth:authenticate` - Authenticate connection
- `message:send` - Send message
- `message:receive` - Receive message
- `message:delivered` - Delivery confirmation
- `message:read` - Read receipt
- `typing:start` - Start typing
- `typing:stop` - Stop typing
- `presence:changed` - User presence update

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Building for Production

1. **Create optimized build**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy**
   - Copy the `dist/` folder to your web server
   - Configure your web server to handle client-side routing
   - Update `VITE_API_URL` to your production API URL

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:3000/api` |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Author

wacvcrcz

## Repository

https://github.com/wacvcrcz/chat-frontend

## Backend Repository

https://github.com/wacvcrcz/express-backend