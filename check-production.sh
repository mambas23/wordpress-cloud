#!/bin/bash

# Script de vérification rapide de la production
# Teste que tout fonctionne correctement

echo "🔍 Vérification de la production WordPress All-In"
echo "=================================================="
echo ""

DOMAIN="wordpress-all-in.shop"
API_URL="https://$DOMAIN/api"

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Résolution DNS
echo "1️⃣  Test de résolution DNS..."
if host $DOMAIN > /dev/null 2>&1; then
    echo -e "${GREEN}✅ DNS résolu${NC}"
else
    echo -e "${RED}❌ Impossible de résoudre $DOMAIN${NC}"
fi

# Test 2: HTTPS
echo ""
echo "2️⃣  Test HTTPS..."
if curl -s -o /dev/null -w "%{http_code}" "https://$DOMAIN" | grep -q "200\|301\|302"; then
    echo -e "${GREEN}✅ HTTPS accessible${NC}"
else
    echo -e "${RED}❌ HTTPS non accessible${NC}"
fi

# Test 3: API Health
echo ""
echo "3️⃣  Test de l'API Health..."
HEALTH_RESPONSE=$(curl -s "$API_URL/health")
if echo "$HEALTH_RESPONSE" | grep -q '"status":"ok"'; then
    echo -e "${GREEN}✅ API Health OK${NC}"
    echo "   Response: $HEALTH_RESPONSE"
else
    echo -e "${RED}❌ API Health échoué${NC}"
    echo "   Response: $HEALTH_RESPONSE"
fi

# Test 4: CORS Headers
echo ""
echo "4️⃣  Test des headers CORS..."
CORS_HEADERS=$(curl -s -I -X OPTIONS \
    -H "Origin: https://$DOMAIN" \
    -H "Access-Control-Request-Method: POST" \
    "$API_URL/support")

if echo "$CORS_HEADERS" | grep -q "Access-Control-Allow-Origin"; then
    echo -e "${GREEN}✅ CORS configuré${NC}"
else
    echo -e "${YELLOW}⚠️  Headers CORS non détectés${NC}"
fi

# Test 5: Frontend
echo ""
echo "5️⃣  Test du frontend..."
if curl -s "https://$DOMAIN" | grep -q "WordPress All-In\|wp-cloud"; then
    echo -e "${GREEN}✅ Frontend chargé${NC}"
else
    echo -e "${YELLOW}⚠️  Frontend peut-être non à jour${NC}"
fi

# Test 6: Page Support
echo ""
echo "6️⃣  Test de la page Support..."
if curl -s "https://$DOMAIN/support" | grep -q "support\|contact"; then
    echo -e "${GREEN}✅ Page Support accessible${NC}"
else
    echo -e "${YELLOW}⚠️  Page Support non détectée${NC}"
fi

# Test 7: SSL Certificate
echo ""
echo "7️⃣  Vérification du certificat SSL..."
SSL_INFO=$(echo | openssl s_client -servername $DOMAIN -connect $DOMAIN:443 2>/dev/null | openssl x509 -noout -dates 2>/dev/null)
if [ ! -z "$SSL_INFO" ]; then
    echo -e "${GREEN}✅ Certificat SSL valide${NC}"
    echo "$SSL_INFO" | sed 's/^/   /'
else
    echo -e "${YELLOW}⚠️  Impossible de vérifier le certificat${NC}"
fi

# Test 8: Latence API
echo ""
echo "8️⃣  Test de latence de l'API..."
START_TIME=$(date +%s%N)
curl -s "$API_URL/health" > /dev/null
END_TIME=$(date +%s%N)
LATENCY=$(( ($END_TIME - $START_TIME) / 1000000 ))
echo "   Latence: ${LATENCY}ms"
if [ $LATENCY -lt 1000 ]; then
    echo -e "${GREEN}✅ Latence acceptable${NC}"
else
    echo -e "${YELLOW}⚠️  Latence élevée${NC}"
fi

# Résumé
echo ""
echo "=================================================="
echo "✅ Vérification terminée"
echo ""
echo "📝 Actions suggérées:"
echo "   - Tester manuellement: https://$DOMAIN/support"
echo "   - Vérifier les logs: sudo journalctl -u wp-cloud-api -n 50"
echo "   - Envoyer un message de test via le formulaire"
