#!/bin/bash

# Script pour rendre tous les scripts exécutables
echo "🔧 Configuration des permissions des scripts..."

chmod +x deploy.sh
chmod +x check-production.sh
chmod +x api/test_config.py

echo "✅ Scripts configurés:"
echo "   - deploy.sh"
echo "   - check-production.sh"
echo "   - api/test_config.py"

echo ""
echo "📝 Vous pouvez maintenant utiliser:"
echo "   ./deploy.sh prod              - Déploiement production"
echo "   ./deploy.sh dev               - Déploiement développement"
echo "   ./check-production.sh         - Vérification production"
echo "   cd api && python test_config.py - Test configuration"
