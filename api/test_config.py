#!/usr/bin/env python3
"""
Script de test de configuration API
Vérifie que toutes les configurations sont correctes avant le déploiement
"""

import os
import sys
from pathlib import Path
from dotenv import load_dotenv
import requests

# Charger les variables d'environnement
load_dotenv()

def print_header(title):
    """Affiche un en-tête formaté"""
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

def test_env_variables():
    """Test des variables d'environnement"""
    print_header("VARIABLES D'ENVIRONNEMENT")

    required_vars = [
        'CLOUDFLARE_API_TOKEN',
        'CLOUDFLARE_ACCOUNT_ID',
        'SMTP_SERVER',
        'SMTP_PORT',
        'SMTP_USERNAME',
        'SMTP_PASSWORD',
        'SUPPORT_EMAILS'
    ]

    missing = []
    for var in required_vars:
        value = os.getenv(var)
        if value:
            # Masquer les informations sensibles
            if 'PASSWORD' in var or 'TOKEN' in var:
                display_value = '*' * 8 + value[-4:] if len(value) > 4 else '***'
            else:
                display_value = value
            print(f"✅ {var}: {display_value}")
        else:
            print(f"❌ {var}: NON DÉFINI")
            missing.append(var)

    if missing:
        print(f"\n⚠️  Variables manquantes: {', '.join(missing)}")
        return False
    return True

def test_smtp_connection():
    """Test de connexion SMTP"""
    print_header("CONNEXION SMTP")

    try:
        import smtplib

        server = os.getenv('SMTP_SERVER')
        port = int(os.getenv('SMTP_PORT', '587'))
        username = os.getenv('SMTP_USERNAME')
        password = os.getenv('SMTP_PASSWORD')

        print(f"Connexion à {server}:{port}...")

        with smtplib.SMTP(server, port, timeout=10) as smtp:
            smtp.starttls()
            smtp.login(username, password)
            print("✅ Connexion SMTP réussie")
            return True

    except Exception as e:
        print(f"❌ Erreur SMTP: {str(e)}")
        return False

def test_cloudflare_api():
    """Test de l'API Cloudflare"""
    print_header("API CLOUDFLARE")

    try:
        token = os.getenv('CLOUDFLARE_API_TOKEN')

        headers = {
            'Authorization': f'Bearer {token}',
            'Content-Type': 'application/json'
        }

        print("Vérification du token Cloudflare...")
        response = requests.get(
            'https://api.cloudflare.com/client/v4/user/tokens/verify',
            headers=headers,
            timeout=10
        )

        if response.status_code == 200:
            data = response.json()
            if data.get('success'):
                print("✅ Token Cloudflare valide")
                print(f"   Status: {data['result']['status']}")
                return True
            else:
                print(f"❌ Token invalide: {data.get('errors')}")
                return False
        else:
            print(f"❌ Erreur HTTP {response.status_code}")
            return False

    except Exception as e:
        print(f"❌ Erreur Cloudflare: {str(e)}")
        return False

def test_cors_config():
    """Affiche la configuration CORS"""
    print_header("CONFIGURATION CORS")

    allowed_origins = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://wordpress-all-in.shop",
        "http://wordpress-all-in.shop"
    ]

    print("Origines autorisées:")
    for origin in allowed_origins:
        print(f"  • {origin}")

    return True

def test_api_health(url="http://localhost:5000/api/health"):
    """Test du endpoint /health de l'API"""
    print_header("SANTÉ DE L'API")

    try:
        print(f"Test de {url}...")
        response = requests.get(url, timeout=5)

        if response.status_code == 200:
            data = response.json()
            print("✅ API en ligne")
            print(f"   Status: {data.get('status')}")
            print(f"   Cloudflare configuré: {data.get('cloudflare_configured')}")
            print(f"   Deployer disponible: {data.get('deployer_available')}")
            return True
        else:
            print(f"❌ API répond avec le code {response.status_code}")
            return False

    except requests.exceptions.ConnectionError:
        print("⚠️  Impossible de se connecter à l'API")
        print("   L'API n'est probablement pas démarrée")
        return False
    except Exception as e:
        print(f"❌ Erreur: {str(e)}")
        return False

def main():
    """Fonction principale"""
    print("\n" + "🔍 TEST DE CONFIGURATION WORDPRESS ALL-IN".center(60))

    results = []

    # Tests
    results.append(("Variables d'environnement", test_env_variables()))
    results.append(("Configuration CORS", test_cors_config()))
    results.append(("Connexion SMTP", test_smtp_connection()))
    results.append(("API Cloudflare", test_cloudflare_api()))
    results.append(("Santé de l'API", test_api_health()))

    # Résumé
    print_header("RÉSUMÉ")

    all_passed = True
    for name, passed in results:
        status = "✅ OK" if passed else "❌ ÉCHEC"
        print(f"{status} - {name}")
        if not passed:
            all_passed = False

    print("\n" + "="*60)

    if all_passed:
        print("✅ Tous les tests sont passés ! L'application est prête.")
        return 0
    else:
        print("⚠️  Certains tests ont échoué. Veuillez corriger les erreurs.")
        return 1

if __name__ == '__main__':
    sys.exit(main())
