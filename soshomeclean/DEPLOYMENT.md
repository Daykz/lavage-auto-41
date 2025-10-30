# Guide de Déploiement - S.O.S Home Clean

## 🐳 Déploiement avec Docker

### Prérequis
- Docker installé sur le serveur
- Docker Compose (optionnel mais recommandé)
- Port 5000 disponible

### Option 1 : Docker simple

#### Build de l'image
```bash
docker build -t soshomeclean-app .
```

#### Lancer le container
```bash
docker run -d \
  --name soshomeclean \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e VITE_CALENDLY_URL=https://calendly.com/yassin-agour/formule-express \
  --restart unless-stopped \
  soshomeclean-app
```

#### Vérifier les logs
```bash
docker logs soshomeclean -f
```

#### Arrêter le container
```bash
docker stop soshomeclean
docker rm soshomeclean
```

### Option 2 : Docker Compose (Recommandé)

#### Lancer l'application
```bash
docker-compose up -d
```

#### Voir les logs
```bash
docker-compose logs -f
```

#### Arrêter l'application
```bash
docker-compose down
```

#### Rebuild après modifications
```bash
docker-compose up -d --build
```

## 🌍 Variables d'Environnement

Créez un fichier `.env` à la racine du projet :

```env
# Application
NODE_ENV=production
PORT=5000

# Calendly URLs
VITE_CALENDLY_URL=https://calendly.com/yassin-agour/formule-express

# Admin (optionnel)
ADMIN_PASSWORD=votre_mot_de_passe_admin_securise

# Database (si vous utilisez PostgreSQL)
# DATABASE_URL=postgresql://user:password@localhost:5432/soshomeclean
```

## 📋 Commandes Utiles

### Vérifier la santé de l'application
```bash
curl http://localhost:5000/api/health
```

### Voir les containers en cours
```bash
docker ps
```

### Voir l'utilisation des ressources
```bash
docker stats soshomeclean
```

### Nettoyer les images inutilisées
```bash
docker system prune -a
```

## 🚀 Déploiement sur un Serveur

### 1. Cloner le projet
```bash
git clone <votre-repo>
cd lavage-auto-41
```

### 2. Configuration
```bash
# Copier le fichier d'environnement
cp .env.example .env

# Éditer les variables
nano .env
```

### 3. Déployer
```bash
docker-compose up -d
```

### 4. Nginx (Reverse Proxy - Optionnel)

Si vous voulez utiliser un nom de domaine :

```nginx
server {
    listen 80;
    server_name soshomeclean.com www.soshomeclean.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 5. SSL avec Let's Encrypt
```bash
sudo certbot --nginx -d soshomeclean.com -d www.soshomeclean.com
```

## 🔄 Mise à Jour de l'Application

```bash
# Pull les dernières modifications
git pull

# Rebuild et redémarrer
docker-compose up -d --build

# Ou avec Docker simple
docker build -t soshomeclean-app .
docker stop soshomeclean
docker rm soshomeclean
docker run -d --name soshomeclean -p 5000:5000 soshomeclean-app
```

## 📊 Monitoring

### Logs en temps réel
```bash
docker-compose logs -f soshomeclean-app
```

### Statistiques du container
```bash
docker stats soshomeclean
```

## 🛠️ Troubleshooting

### Le container ne démarre pas
```bash
# Vérifier les logs
docker logs soshomeclean

# Vérifier que le port n'est pas déjà utilisé
sudo lsof -i :5000
```

### L'application ne répond pas
```bash
# Redémarrer le container
docker restart soshomeclean

# Ou avec docker-compose
docker-compose restart
```

### Réinitialiser complètement
```bash
docker-compose down
docker system prune -a
docker-compose up -d --build
```

## 🔒 Sécurité

- ✅ Le container utilise un utilisateur non-root
- ✅ Les dépendances de développement ne sont pas incluses en production
- ✅ Health check configuré
- ✅ Utilisez HTTPS en production (Nginx + Let's Encrypt)
- ✅ Changez le mot de passe admin par défaut
- ✅ N'exposez pas le port 5000 directement, utilisez Nginx comme reverse proxy

## 📞 Support

En cas de problème, vérifiez :
1. Les logs Docker : `docker logs soshomeclean`
2. L'état du container : `docker ps -a`
3. Les variables d'environnement : `docker exec soshomeclean env`
