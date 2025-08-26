# Plan technique de l'API

## Auth
- `POST /api/auth/register` : { name, email, password }
- `POST /api/auth/login` : { email, password }

## Users (me)
- `GET /api/me` : profil courant (JWT)
- `GET /api/stats` : stats (projets, revenus, factures payées)

## Projects
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

## Clients
- `GET /api/clients`
- `POST /api/clients`
- `GET /api/clients/:id`
- `PUT /api/clients/:id`
- `DELETE /api/clients/:id`

## Invoices
- `GET /api/invoices`
- `POST /api/invoices`
- `GET /api/invoices/:id`
- `PUT /api/invoices/:id`
- `DELETE /api/invoices/:id`
- `GET /api/invoices/:id/pdf` : (stub HTML → PDF)

### Modèles (Mongoose)
**User**: { name, email(unique), passwordHash, createdAt }  
**Project**: { userId, title, description, status, tags[], link, imageUrl, budget, clientId?, createdAt, updatedAt }  
**Client**: { userId, name, email, company, phone, notes, createdAt }  
**Invoice**: { userId, clientId, items[{label, qty, unitPrice}], currency, total, status, dueDate, createdAt }
