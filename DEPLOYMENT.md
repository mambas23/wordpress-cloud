# Guide de Déploiement - WordPress All-In

## 📋 Prérequis

- Node.js 18+ et npm
- Python 3.8+
- Docker et Docker Compose
- Compte Cloudflare avec API Token

## 🚀 Déploiement en Production

### 1. Configuration Frontend (React)

```bash
# Copier les variables d'environnement de production
cp .env.production .env

# Installer les dépendances
npm install

# Build pour la production
npm run build

# Le dossier build/ contient les fichiers statiques à déployer
```

### 2. Configuration Backend (Flask API)

```bash
cd api

# Créer un environnement virtuel Python
python3 -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate

# Installer les dépendances
pip install flask flask-cors python-dotenv requests docker smtplib

# Copier et configurer .env dans le dossier api/
cp ../.env api/.env
```

**Important:** Assurez-vous que l'API Flask écoute sur `0.0.0.0:5000` et que votre reverse proxy (nginx/apache) route `/api/*` vers le backend Flask.

### 3. Configuration Nginx (Exemple)

```nginx
server {
    listen 443 ssl http2;
    server_name wordpress-all-in.shop;

    ssl_certificate /etc/letsencrypt/live/wordpress-all-in.shop/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/wordpress-all-in.shop/privkey.pem;

    # Frontend React (fichiers statiques)
    root /var/www/wp-cloud/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API Flask
    location /api/ {
        proxy_pass http://localhost:5000/api/;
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

# Redirection HTTP vers HTTPS
server {
    listen 80;
    server_name wordpress-all-in.shop;
    return 301 https://$host$request_uri;
}
```

### 4. Démarrer l'API Flask avec systemd

Créer un fichier service: `/etc/systemd/system/wp-cloud-api.service`

```ini
[Unit]
Description=WordPress Cloud API
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/wp-cloud/api
Environment="PATH=/var/www/wp-cloud/api/venv/bin"
ExecStart=/var/www/wp-cloud/api/venv/bin/python app.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Activer et démarrer le service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable wp-cloud-api
sudo systemctl start wp-cloud-api
sudo systemctl status wp-cloud-api
```

## 🔧 Configuration des Variables d'Environnement

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://wordpress-all-in.shop/api
REACT_APP_DOMAIN=https://wordpress-all-in.shop
REACT_APP_ENV=production
```

### Backend (api/.env)
```env
# Cloudflare
CLOUDFLARE_API_TOKEN=votre_token_cloudflare
CLOUDFLARE_ACCOUNT_ID=votre_account_id

# Email (Namecheap Private Email)
SMTP_SERVER=mail.privateemail.com
SMTP_PORT=587
SMTP_USERNAME=support@wordpress-all-in.shop
SMTP_PASSWORD=votre_mot_de_passe

# Support emails
SUPPORT_EMAILS=email1@gmail.com,email2@gmail.com
```

## ✅ Vérification du Déploiement

1. **Test de l'API:**
```bash
curl https://wordpress-all-in.shop/api/health
```

2. **Test du formulaire de support:**
   - Aller sur https://wordpress-all-in.shop/support
   - Remplir et envoyer un message
   - Vérifier la réception sur les emails de support

3. **Console développeur:**
   - F12 pour ouvrir les DevTools
   - Vérifier la configuration affichée dans la console
   - Vérifier qu'aucune erreur CORS n'apparaît

## 🐛 Dépannage

### Erreur CORS
Si vous voyez des erreurs CORS dans la console:
1. Vérifier que l'API Flask est bien démarrée
2. Vérifier que le domaine est bien autorisé dans `api/app.py` (ligne 38-45)
3. Vérifier que nginx route correctement les requêtes `/api/*`

### Messages de support non envoyés
1. Vérifier les logs de l'API: `sudo journalctl -u wp-cloud-api -f`
2. Vérifier les identifiants SMTP dans `.env`
3. Tester la connexion SMTP manuellement

### Build React ne prend pas en compte les variables
1. Les variables REACT_APP_* doivent être définies AVANT le build
2. Supprimer `build/` et rebuilder: `rm -rf build && npm run build`
3. Vérifier que `.env.production` est bien présent

## 📊 Monitoring

### Logs API Flask
```bash
# Logs en temps réel
sudo journalctl -u wp-cloud-api -f

# Dernières 100 lignes
sudo journalctl -u wp-cloud-api -n 100
```

### Logs Nginx
```bash
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## 🔄 Mise à jour

```bash
# Frontend
cd /var/www/wp-cloud
git pull
npm install
npm run build
sudo systemctl restart nginx

# Backend API
cd /var/www/wp-cloud/api
git pull
pip install -r requirements.txt  # si requirements.txt existe
sudo systemctl restart wp-cloud-api
```

## 📧 Support

Email: support@wordpress-all-in.shop
