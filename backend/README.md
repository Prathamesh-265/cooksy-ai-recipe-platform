# AI Recipe Platform - Backend

Strapi v5 headless CMS for managing recipes, pantry items, user authentication, and content delivery via REST API.

## 🚀 Quick Start

**Prerequisites:** Node.js >=20.0.0, npm >=6.0.0

```bash
# Install & Setup
npm install
cp .env.example .env

# Development (with auto-reload)
npm run dev

# Production
npm run build
npm run start
```

Server runs at: `http://localhost:1337`

## 📋 Core Endpoints

| Method | Endpoint                   | Description    |
| ------ | -------------------------- | -------------- |
| `GET`  | `/api/recipes`             | List recipes   |
| `GET`  | `/api/recipes/:id`         | Recipe details |
| `GET`  | `/api/pantry-items`        | User pantry    |
| `GET`  | `/api/saved-recipes`       | Saved recipes  |
| `POST` | `/api/auth/local`          | Login          |
| `POST` | `/api/auth/local/register` | Register       |

## 📁 Project Structure

```
backend/
├── config/              # Configuration
├── src/api/            # API endpoints
│   ├── recipe/
│   ├── pantry-item/
│   └── saved-recipe/
├── public/uploads/     # Media files
└── package.json
```

## ⚙️ Environment Variables

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=your_keys
DATABASE_CLIENT=sqlite        # or postgres
DATABASE_FILENAME=.tmp/data.db
STRAPI_ADMIN_EMAIL=admin@example.com
STRAPI_ADMIN_PASSWORD=password
```

## 📜 Available Scripts

```bash
npm run dev              # Development mode
npm run start            # Production mode
npm run build            # Build admin panel
npm run console          # Strapi console
npm run upgrade          # Upgrade Strapi
npm run deploy           # Deploy to Strapi Cloud
```

## 📚 Tech Stack

- **Strapi** v5.33.1 - Headless CMS
- **Node.js** >=20.0.0, <=24.x.x
- **Database** - SQLite (dev) / PostgreSQL (prod)

## 🌐 Deployment

- **Strapi Cloud** (recommended): `npm run deploy`
- **Self-hosted**: Docker, Heroku, DigitalOcean, AWS, Azure, Railway, Render
- Update `.env` with production values before deploying

## 📚 Resources

- [Strapi Docs](https://docs.strapi.io)
- [REST API Guide](https://docs.strapi.io/developer-docs/latest/api/rest)
- [Deployment](https://docs.strapi.io/dev-docs/deployment)

## 📄 License

Proprietary - All rights reserved
