# WordPress All-In - Cloud Deployment Platform

Plateforme de déploiement automatique de sites WordPress avec Docker et Cloudflare Tunnels.

## 🚀 Déploiement Production

### 1. Build Frontend

```bash
# Configuration production
cp .env.production .env

# Build
npm install
npm run build
```

### 2. Installer le Service API

```bash
# Copier la configuration
cp .env api/.env

# Créer le service systemd
sudo nano /etc/systemd/system/wp-cloud-api.service
```

Coller ce contenu :

```ini
[Unit]
Description=WordPress Cloud API
After=network.target

[Service]
Type=simple
User=debian
WorkingDirectory=/home/debian/testdocker/wordpress-cloud/api
Environment="PATH=/usr/bin:/usr/local/bin"
ExecStart=/usr/bin/python3 /home/debian/testdocker/wordpress-cloud/api/app.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Activer et démarrer
sudo systemctl daemon-reload
sudo systemctl enable wp-cloud-api
sudo systemctl start wp-cloud-api
sudo systemctl status wp-cloud-api
```

### 3. Configuration Nginx

```bash
sudo nano /etc/nginx/sites-available/wordpress-all-in
```

```nginx
server {
    listen 443 ssl http2;
    server_name wordpress-all-in.shop;

    ssl_certificate /etc/letsencrypt/live/wordpress-all-in.shop/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/wordpress-all-in.shop/privkey.pem;

    # Frontend React
    root /home/debian/testdocker/wordpress-cloud/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API Flask
    location /api/ {
        proxy_pass http://127.0.0.1:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name wordpress-all-in.shop;
    return 301 https://$host$request_uri;
}
```

```bash
# Activer le site
sudo ln -s /etc/nginx/sites-available/wordpress-all-in /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 4. Vérification

```bash
# Status du service
sudo systemctl status wp-cloud-api

# Logs en temps réel
sudo journalctl -u wp-cloud-api -f

# Test API local
curl http://localhost:5000/api/health

# Test production
curl https://wordpress-all-in.shop/api/health
```

## ⚙️ Configuration

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://wordpress-all-in.shop/api
REACT_APP_DOMAIN=https://wordpress-all-in.shop
REACT_APP_ENV=production
```

### Backend (api/.env)
```env
# Cloudflare
CLOUDFLARE_API_TOKEN=your_token
CLOUDFLARE_ACCOUNT_ID=your_account_id

# Email
SMTP_SERVER=mail.privateemail.com
SMTP_PORT=587
SMTP_USERNAME=support@wordpress-all-in.shop
SMTP_PASSWORD=your_password

# Support
SUPPORT_EMAILS=email1@gmail.com,email2@gmail.com
```

## 🔧 Développement Local

```bash
# Configuration
cp .env.local .env

# Frontend
npm install
npm start

# Backend (terminal séparé)
cd api
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

## 🐛 Dépannage

### Service ne démarre pas

```bash
# Vérifier les logs
sudo journalctl -u wp-cloud-api -n 50

# Vérifier le chemin Python
which python3

# Tester manuellement
cd /home/debian/testdocker/wordpress-cloud/api
python3 app.py
```

### Erreur 502 Bad Gateway

```bash
# Vérifier que l'API écoute
netstat -tlnp | grep 5000

# Redémarrer le service
sudo systemctl restart wp-cloud-api

# Vérifier nginx
sudo nginx -t
```

### Messages de support non reçus

```bash
# Tester la configuration
cd api
python test_config.py
```

## 📁 Structure

```
wordpress-cloud/
├── api/
│   ├── app.py                    # Backend Flask
│   ├── deploiement.py            # Déploiement WordPress
│   ├── test_config.py            # Test configuration
│   ├── requirements.txt
│   └── .env                      # Config backend
├── src/
│   ├── config/
│   │   └── environment.js        # Config environnements
│   ├── components/
│   │   └── ui/
│   │       └── Alert.js          # Composant Alert
│   ├── pages/
│   │   └── Support.js            # Page support
│   └── services/
│       └── api.js                # Service API
├── build/                        # Build production
├── .env.production               # Config prod
├── .env.local                    # Config dev
├── deploy.sh                     # Script déploiement
└── check-production.sh           # Tests automatiques
```

## 📞 Support

- **Email:** support@wordpress-all-in.shop
- **Site:** https://wordpress-all-in.shop
