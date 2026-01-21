#!/bin/bash

# Script d'installation du service wp-cloud-api

echo "🔧 Installation du service wp-cloud-api"
echo ""

# Copier le fichier service
echo "📋 Copie du fichier service..."
sudo cp api/wp-cloud-api.service /etc/systemd/system/

# Recharger systemd
echo "🔄 Rechargement systemd..."
sudo systemctl daemon-reload

# Activer le service
echo "✅ Activation du service..."
sudo systemctl enable wp-cloud-api

# Démarrer le service
echo "🚀 Démarrage du service..."
sudo systemctl start wp-cloud-api

# Attendre 2 secondes
sleep 2

# Afficher le status
echo ""
echo "📊 Status du service:"
sudo systemctl status wp-cloud-api --no-pager

echo ""
echo "✅ Installation terminée!"
echo ""
echo "Commandes utiles:"
echo "  sudo systemctl status wp-cloud-api    - Voir le status"
echo "  sudo systemctl restart wp-cloud-api   - Redémarrer"
echo "  sudo systemctl stop wp-cloud-api      - Arrêter"
echo "  sudo journalctl -u wp-cloud-api -f    - Voir les logs"
