# 🚀 Guide de Démarrage Rapide

## Pour le développement local

```bash
# 1. Configurer l'environnement
cp .env.local .env

# 2. Installer les dépendances frontend
npm install

# 3. Démarrer le frontend
npm start

# 4. Dans un autre terminal, démarrer le backend
cd api
python app.py
```

Le site sera accessible sur `http://localhost:3000`

---

## Pour la production

### Première fois seulement

```bash
# 1. Configurer les variables de production
cp .env.production .env

# Éditer .env et api/.env avec vos vraies valeurs:
# - CLOUDFLARE_API_TOKEN
# - CLOUDFLARE_ACCOUNT_ID
# - SMTP_PASSWORD
# - etc.
```

### À chaque déploiement

```bash
# 1. Build du frontend
npm install
npm run build

# 2. Copier le build vers votre serveur
# Exemple avec SCP:
scp -r build/* user@wordpress-all-in.shop:/var/www/wp-cloud/

# 3. Redémarrer l'API sur le serveur
ssh user@wordpress-all-in.shop
sudo systemctl restart wp-cloud-api

# 4. Vérifier que tout fonctionne
./check-production.sh
```

---

## Tests rapides

```bash
# Tester la configuration backend
cd api
python test_config.py

# Vérifier la production
./check-production.sh

# Test manuel de l'API
curl https://wordpress-all-in.shop/api/health
```

---

## Résolution de problèmes

### Erreur CORS
```bash
# Vérifier que l'API est démarrée
curl http://localhost:5000/api/health

# Vérifier les logs de l'API
sudo journalctl -u wp-cloud-api -f
```

### Messages de support non reçus
```bash
# Tester la config SMTP
cd api
python test_config.py

# Vérifier les logs
sudo journalctl -u wp-cloud-api -f | grep -i "support\|smtp"
```

### Build React ne prend pas en compte .env
```bash
# Supprimer et rebuilder
rm -rf build/
npm run build

# Vérifier que les variables sont définies
cat .env
```

---

## Commandes utiles

```bash
# Logs de l'API
sudo journalctl -u wp-cloud-api -f

# Logs Nginx
sudo tail -f /var/log/nginx/error.log

# Redémarrer tous les services
sudo systemctl restart wp-cloud-api nginx

# Vérifier le statut
sudo systemctl status wp-cloud-api
```

---

## URLs importantes

- **Frontend:** https://wordpress-all-in.shop
- **Page Support:** https://wordpress-all-in.shop/support
- **API Health:** https://wordpress-all-in.shop/api/health
- **Email Support:** support@wordpress-all-in.shop

---

## Structure des fichiers

```
wp-cloud/
├── src/
│   ├── config/
│   │   └── environment.js        # Configuration des environnements
│   ├── pages/
│   │   └── Support.js             # Page de support améliorée
│   ├── components/
│   │   └── ui/
│   │       └── Alert.js           # Composant Alert
│   └── services/
│       └── api.js                 # Service API
├── api/
│   ├── app.py                     # Backend Flask
│   ├── deploiement.py             # Déploiement WordPress
│   ├── requirements.txt           # Dépendances Python
│   └── test_config.py             # Tests de configuration
├── .env.production                # Config production
├── .env.local                     # Config développement
├── deploy.sh                      # Script de déploiement
├── check-production.sh            # Script de vérification
├── DEPLOYMENT.md                  # Guide complet
└── QUICKSTART.md                  # Ce fichier
```

---

✅ **Prêt à déployer !**
