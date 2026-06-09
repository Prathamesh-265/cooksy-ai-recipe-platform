# 🍳 Cooksy - AI Powered Recipe Platform

Cooksy is an AI-powered recipe assistant that helps users transform available ingredients into delicious meals. Users can scan pantry items using AI, manage ingredients, generate personalized recipes, save favorites, and receive smart cooking recommendations.

## ✨ Features

- 🤖 AI Recipe Generation using Gemini AI
- 📸 AI Pantry Image Scanning
- 🥗 Personalized Recipe Recommendations
- 📦 Pantry Management System
- 🔖 Save Favorite Recipes
- 🔐 Secure Authentication with Clerk
- ⚡ Rate Limiting & Bot Protection using Arcjet
- 🖼 Dynamic Recipe Images
- 📱 Fully Responsive Design
- 🚀 Production-Ready Architecture

---

## 🛠 Tech Stack

### Frontend

- Next.js 16
- React
- Tailwind CSS
- Clerk Authentication
- Sonner Toast Notifications
- Lucide Icons

### Backend

- Strapi v5 Headless CMS
- Node.js
- REST APIs

### AI & Services

- Gemini AI
- Arcjet
- Unsplash API

### Database

- SQLite (Current Development Database)
- PostgreSQL (Production Ready)

---

## 📂 Project Structure

```text
ai-recipe-platform/
│
├── frontend/
│   ├── app/
│   ├── actions/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── public/
│
├── backend/
│   ├── config/
│   ├── src/api/
│   │   ├── recipe/
│   │   ├── pantry-item/
│   │   └── saved-recipe/
│   └── public/
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone <repository-url>
cd ai-recipe-platform
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```text
http://localhost:3000
```

### Backend Setup

```bash
cd backend
npm install
npm run develop
```

Runs on:

```text
http://localhost:1337
```

---

## 🔑 Environment Variables

### Frontend (.env.local)

```env
NEXT_PUBLIC_STRAPI_URL=
STRAPI_API_TOKEN=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

GEMINI_API_KEY=
ARCJET_KEY=
UNSPLASH_ACCESS_KEY=
```

### Backend (.env)

```env
HOST=0.0.0.0
PORT=1337

APP_KEYS=
API_TOKEN_SALT=
ADMIN_JWT_SECRET=
TRANSFER_TOKEN_SALT=
JWT_SECRET=
ENCRYPTION_KEY=

DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

---

## 📡 Core Functionality

### AI Pantry Scan

1. Upload pantry/fridge image
2. Gemini Vision detects ingredients
3. Ingredients are saved to pantry
4. Smart recipe recommendations are generated

### AI Recipe Generation

1. User selects ingredients
2. Gemini AI creates recipes
3. Recipe stored in Strapi CMS
4. User can save recipes for later

### Pantry Management

- Add ingredients manually
- Scan ingredients using AI
- Edit pantry items
- Delete pantry items

---

## 📡 Main API Resources

| Resource | Purpose |
|-----------|----------|
| Recipes | Recipe storage & retrieval |
| Pantry Items | Ingredient management |
| Saved Recipes | User favorites |
| Users | Authentication & profiles |

---

## 🏗 Production Deployment

### Recommended Stack

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | SQLite Persistent Disk / PostgreSQL |
| Authentication | Clerk |
| AI | Gemini AI |

---

## 🎯 Key Highlights

- AI-powered cooking assistant
- Full-stack architecture
- Secure authentication
- Rate limiting & bot protection
- Responsive modern UI
- CMS-driven content management
- Real-world production deployment workflow

---
