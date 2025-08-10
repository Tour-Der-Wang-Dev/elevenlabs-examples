# AI Audio Showcase Platform

A modern, full-featured platform showcasing ElevenLabs AI audio capabilities. Built with React, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

### Core Features ✅

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Project Management**: Create, manage, and showcase audio projects
- **Interactive Audio Player**: Built-in audio player with waveform visualization
- **API Documentation**: Complete integration guides and examples
- **Real-time Analytics**: Usage tracking and performance metrics (Premium)
- **Custom Voice Creation**: Build and train custom voice models (Premium)

### Advanced Features 🚧

- **Team Collaboration**: Share projects and work together
- **Subscription Management**: Freemium model with Stripe integration
- **Advanced Security**: Role-based access control and encryption
- **Real-time Updates**: Live collaboration and notifications

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS with custom design system
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **API Integration**: ElevenLabs API
- **Forms**: React Hook Form with Zod validation

## 📦 Installation

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd examples/ai-audio-showcase
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:

   ```bash
   cp .env.example .env
   ```

4. **Configure your environment variables**:

   ```env
   VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Set up Supabase database**:
   - Create a new Supabase project
   - Run the SQL schema from `docs/database-schema.sql`
   - Configure authentication settings

6. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Navbar.tsx      # Top navigation
│   └── Sidebar.tsx     # Side navigation
├── pages/              # Route components
│   ├── HomePage.tsx    # Landing page
│   ├── ProjectsPage.tsx # Projects management
│   ├── DocumentationPage.tsx # API docs
│   ├── CustomVoicePage.tsx # Voice creation (Premium)
│   ├── AnalyticsPage.tsx # Usage analytics (Premium)
│   └── AccountPage.tsx # User settings
├── lib/                # Utilities and services
│   └── supabase.ts     # Database client and helpers
├── types/              # TypeScript definitions
│   └── env.ts          # Environment configuration
└── index.css          # Global styles and Tailwind
```

## 🎨 Design System

The platform uses a custom design system built on Tailwind CSS:

### Colors

- **Primary**: Indigo/Purple gradient
- **Accent**: Orange/Amber gradient
- **Success**: Green tones
- **Neutral**: Slate grays

### Components

- **Buttons**: Primary, secondary, accent variants
- **Cards**: Soft shadows with hover effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Glass morphism navbar and sidebar

### Animations

- **Framer Motion**: Page transitions and micro-interactions
- **CSS Animations**: Waveform visualizations and loading states
- **Hover Effects**: Scale and shadow transformations

## 🔑 API Integration

### ElevenLabs API

The platform integrates with ElevenLabs for:

- Text-to-speech conversion
- Voice cloning and customization
- Streaming audio generation
- Voice model management

### Usage Example

```typescript
import { getConfig } from "./types/env";

const config = getConfig();
const response = await fetch(`${config.elevenlabs.apiUrl}/v1/text-to-speech`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${config.elevenlabs.apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    text: "Hello, world!",
    voice_id: "voice_id_here",
  }),
});
```

## 💾 Database Schema

The platform uses Supabase with the following main tables:

- **user_profiles**: User information and preferences
- **projects**: Audio projects and demos
- **voice_configurations**: Custom voice settings
- **api_usage_logs**: Analytics and usage tracking
- **project_collaborators**: Team collaboration
- **subscriptions**: Premium subscription management

See `docs/database-schema.sql` for the complete schema.

## 🔒 Security

- **Row Level Security**: Supabase RLS policies for data protection
- **Authentication**: Email/password and OAuth support
- **API Key Management**: Secure storage and rotation
- **Role-based Access**: Different permissions for users and admins

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to your hosting provider

## 📚 Documentation

### Getting Started

- [ElevenLabs API Documentation](https://elevenlabs.io/docs/api-reference/getting-started)
- [Supabase Documentation](https://supabase.com/docs)
- [React Router Documentation](https://reactrouter.com/en/main)

### Development

- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/documentation` page in the app
- **Issues**: Create an issue on GitHub
- **Community**: Join our Discord server
- **Email**: support@elevenlabs.io

## 🔮 Roadmap

### Phase 1 ✅

- [x] Project setup and basic UI
- [x] Navigation and routing
- [x] Supabase integration
- [x] Environment configuration

### Phase 2 🚧

- [ ] ElevenLabs API integration
- [ ] Audio player functionality
- [ ] Project CRUD operations
- [ ] User authentication

### Phase 3 📅

- [ ] Custom voice creation
- [ ] Analytics dashboard
- [ ] Team collaboration
- [ ] Subscription management

### Phase 4 🔮

- [ ] Real-time features
- [ ] Advanced security
- [ ] Mobile app
- [ ] Enterprise features
