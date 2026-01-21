#!/bin/bash

# Script de déploiement WordPress All-In
# Usage: ./deploy.sh [dev|prod]

set -e

ENV=${1:-prod}

echo "🚀 Déploiement WordPress All-In - Environnement: $ENV"

if [ "$ENV" = "prod" ]; then
    echo "📦 Mode PRODUCTION"

    # Vérifier que .env.production existe
    if [ ! -f ".env.production" ]; then
        echo "❌ Erreur: .env.production n'existe pas"
        exit 1
    fi

    # Copier les variables de production
    cp .env.production .env
    echo "✅ Variables de production copiées"

    # Build du frontend
    echo "🔨 Build du frontend React..."
    npm install
    npm run build
    echo "✅ Frontend buildé dans ./build/"

    # Instructions pour le backend
    echo ""
    echo "📋 Étapes manuelles pour le backend:"
    echo "   1. cd api"
    echo "   2. Copier .env dans api/: cp ../.env api/.env"
    echo "   3. Redémarrer l'API: sudo systemctl restart wp-cloud-api"
    echo "   4. Vérifier les logs: sudo journalctl -u wp-cloud-api -f"

elif [ "$ENV" = "dev" ]; then
    echo "🔧 Mode DÉVELOPPEMENT"

    # Vérifier que .env.local existe
    if [ ! -f ".env.local" ]; then
        echo "❌ Erreur: .env.local n'existe pas"
        exit 1
    fi

    # Copier les variables de dev
    cp .env.local .env
    echo "✅ Variables de développement copiées"

    # Installer les dépendances
    npm install
    echo "✅ Dépendances installées"

    echo ""
    echo "📋 Pour démarrer en dev:"
    echo "   Frontend: npm start"
    echo "   Backend: cd api && python app.py"

else
    echo "❌ Environnement invalide: $ENV"
    echo "Usage: ./deploy.sh [dev|prod]"
    exit 1
fi

echo ""
echo "✅ Déploiement terminé!"
