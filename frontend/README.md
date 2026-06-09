# AI Recipe Platform - Frontend

A Next.js 16 web app for AI-powered recipe discovery, meal planning, and pantry management with user authentication via Clerk.

## 🚀 Quick Start

**Prerequisites:** Node.js >=18.0.0, npm >=9.0.0

```bash
# Install & Setup
npm install
cp .env.example .env.local

# Development
npm run dev

# Production
npm run build
npm run start
```

App runs at: `http://localhost:3000`

## ✨ Key Features

- 🔐 User authentication & subscription (Free/Pro) via Clerk
- 🔍 Search & filter recipes by cuisine & meal type
- 🥘 Pantry management with AI recipe suggestions
- 📋 Save recipes, create meal plans, generate shopping lists
- 📄 Export meal plans as PDF
- 🤖 Google Generative AI integration for smart recommendations
- 🛡️ Arcjet security & rate limiting
- 🌙 Dark mode support

## 📁 Project Structure

```
frontend/
├── app/                  # Next.js app routes
│   ├── (auth)/          # Sign in/up pages
│   └── (main)/          # Dashboard, recipes, pantry
├── components/          # React components
├── actions/             # Server actions
├── hooks/              # Custom hooks
├── lib/                # Utils, config, data
└── public/             # Static assets
```

## ⚙️ Environment Variables

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
NEXT_PUBLIC_API_URL=http://localhost:1337/api
NEXT_PUBLIC_GOOGLE_AI_KEY=your_ai_key
NEXT_PUBLIC_ARCJET_KEY=your_arcjet_key
```

## 📚 Tech Stack

- **Next.js** 16.1.1 - React framework
- **React** 19.2.3 - UI library
- **Clerk** 6.36.5 - Authentication
- **Tailwind CSS** 4 - Styling
- **Radix UI** - Components
- **Google Generative AI** - AI features

## 📜 Available Scripts

```bash
npm run dev              # Development server
npm run build            # Production build
npm run start            # Production server
npm run lint             # ESLint check
```

## 🌐 Deployment

- **Vercel** (recommended): `npx vercel`
- **Netlify**: Connect repo, build: `npm run build`, publish: `.next`
- **Docker**: Build & run containerized app
- **Self-hosted**: Any Node.js hosting

Update environment variables for production.

## 🔗 Main Routes

| Route           | Purpose        |
| --------------- | -------------- |
| `/`             | Landing page   |
| `/sign-in`      | Clerk sign in  |
| `/sign-up`      | Clerk sign up  |
| `/dashboard`    | User dashboard |
| `/pantry`       | Pantry items   |
| `/recipes`      | Browse recipes |
| `/recipes/[id]` | Recipe details |

## 🍽️ Supported Filters

**Cuisines:** Italian, Chinese, Mexican, Indian, American, Thai, Japanese, Mediterranean, French, Korean, Vietnamese, Spanish, Greek, Turkish, Moroccan, Brazilian, Caribbean, Middle Eastern, British, German, Portuguese, Other

**Categories:** Breakfast, Lunch, Dinner, Snack, Dessert

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Clerk Docs](https://clerk.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Google AI](https://ai.google.dev)

## 📄 License

Proprietary - All rights reserved
