# Script de déploiement PowerShell pour Windows
# Usage: .\deploy.ps1 -Environment prod
#        .\deploy.ps1 -Environment dev

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet('dev','prod')]
    [string]$Environment = 'prod'
)

Write-Host "🚀 Déploiement WordPress All-In - Environnement: $Environment" -ForegroundColor Cyan
Write-Host ""

if ($Environment -eq 'prod') {
    Write-Host "📦 Mode PRODUCTION" -ForegroundColor Green

    # Vérifier que .env.production existe
    if (-not (Test-Path ".env.production")) {
        Write-Host "❌ Erreur: .env.production n'existe pas" -ForegroundColor Red
        exit 1
    }

    # Copier les variables de production
    Copy-Item ".env.production" ".env" -Force
    Write-Host "✅ Variables de production copiées" -ForegroundColor Green

    # Build du frontend
    Write-Host "🔨 Build du frontend React..." -ForegroundColor Yellow
    npm install
    npm run build
    Write-Host "✅ Frontend buildé dans ./build/" -ForegroundColor Green

    # Instructions pour le backend
    Write-Host ""
    Write-Host "📋 Étapes manuelles pour le backend:" -ForegroundColor Cyan
    Write-Host "   1. cd api"
    Write-Host "   2. Copier .env dans api/: Copy-Item ..\.env api\.env"
    Write-Host "   3. Redémarrer l'API sur le serveur"

} elseif ($Environment -eq 'dev') {
    Write-Host "🔧 Mode DÉVELOPPEMENT" -ForegroundColor Yellow

    # Vérifier que .env.local existe
    if (-not (Test-Path ".env.local")) {
        Write-Host "❌ Erreur: .env.local n'existe pas" -ForegroundColor Red
        exit 1
    }

    # Copier les variables de dev
    Copy-Item ".env.local" ".env" -Force
    Write-Host "✅ Variables de développement copiées" -ForegroundColor Green

    # Installer les dépendances
    npm install
    Write-Host "✅ Dépendances installées" -ForegroundColor Green

    Write-Host ""
    Write-Host "📋 Pour démarrer en dev:" -ForegroundColor Cyan
    Write-Host "   Frontend: npm start"
    Write-Host "   Backend: cd api && python app.py"
}

Write-Host ""
Write-Host "✅ Déploiement terminé!" -ForegroundColor Green
