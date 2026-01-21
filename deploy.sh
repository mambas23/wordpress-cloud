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

    # Copier .env dans api/
    echo ""
    echo "📋 Configuration backend..."
    cp .env api/.env
    echo "✅ Variables copiées dans api/.env"

    # Installer le service si nécessaire
    if ! systemctl is-active --quiet wp-cloud-api; then
        echo ""
        echo "⚠️  Le service wp-cloud-api n'est pas actif"
        echo "   Pour l'installer: ./install-service.sh"
        echo "   Ou manuellement: sudo cp api/wp-cloud-api.service /etc/systemd/system/ && sudo systemctl enable --now wp-cloud-api"
    else
        echo ""
        echo "🔄 Redémarrage du service..."
        sudo systemctl restart wp-cloud-api
        echo "✅ Service redémarré"

        echo ""
        echo "📊 Status du service:"
        sudo systemctl status wp-cloud-api --no-pager -l
    fi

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
