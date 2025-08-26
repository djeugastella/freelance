# Freelance Portfolio Manager

Un tableau de bord moderne pour freelances : **projets, clients, factures, analytics** + une **page portfolio publique**.  
Stack : **React + Vite + Tailwind** (frontend), **Node.js + Express + MongoDB + JWT** (backend).  
Déploiement : **Docker** (docker-compose), **GitHub Actions** (CI).

## Démarrage rapide avec Docker
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
docker compose up --build
# Frontend : http://localhost:5173
# Backend  : http://localhost:4000  (Swagger: /api/docs)
```

## Démarrage manuel
```bash
# Backend
cd backend && cp .env.example .env && npm install && npm run dev

# Frontend
cd frontend && cp .env.example .env && npm install && npm run dev
```

## Structure
```
backend/  # API Express + Mongo + JWT
frontend/ # React + Vite + Tailwind
docs/     # ARCHITECTURE.md, API.md
.github/  # CI
docker-compose.yml
```


## Branding & demo data

- Le projet est brandé par défaut `TonNom Freelance` avec un logo SVG (`frontend/src/assets/logo.svg`).
- Pour remplacer le branding, remplace le SVG et mets tes couleurs dans `frontend/src/styles.css`.

### Charger les données de démonstration
```bash
# Depuis le dossier backend
cp .env.example .env
npm install
npm run seed
# crée un utilisateur demo@demo.com / demo avec clients, projets et factures
```
