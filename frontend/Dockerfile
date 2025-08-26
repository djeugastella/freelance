FROM node:18-alpine

WORKDIR /app

# Copier uniquement les fichiers nécessaires pour l'installation
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du projet
COPY . .

# Exposer le port pour Vite
EXPOSE 5173

# Lancer Vite
CMD ["npm", "run", "dev"]
