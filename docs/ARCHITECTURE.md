# Architecture

- **Frontend** : Vite + React + Tailwind. Pages : Auth, Dashboard, Projects, Clients, Invoices, Portfolio (public).
- **Backend** : Express + Mongoose + JWT.
- **DB** : MongoDB (User, Project, Client, Invoice).
- **API** : REST + Swagger (OpenAPI).
- **CI** : GitHub Actions (tests back + build front).
- **Docker** : mongo, backend, frontend.

User ──< Project >── Client  
User ──< Invoice >── Client
