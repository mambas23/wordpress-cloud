/**
 * Configuration des environnements
 * Détecte automatiquement l'environnement et applique la bonne configuration
 */

const environments = {
  development: {
    API_URL: 'http://localhost:5000/api',
    DOMAIN: 'http://localhost:3000',
    ENV: 'development',
  },
  production: {
    API_URL: 'https://wordpress-all-in.shop/api',
    DOMAIN: 'https://wordpress-all-in.shop',
    ENV: 'production',
  },
};

// Déterminer l'environnement actuel
const getCurrentEnvironment = () => {
  // 1. Vérifier si on est explicitement en production via la variable d'environnement
  if (process.env.REACT_APP_ENV === 'production') {
    return 'production';
  }

  // 2. Vérifier si on est sur le domaine de production
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname === 'wordpress-all-in.shop' || hostname.includes('wordpress-all-in')) {
      return 'production';
    }
  }

  // 3. Vérifier le NODE_ENV
  if (process.env.NODE_ENV === 'production') {
    // En production build, vérifier si une API_URL est définie
    if (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.includes('wordpress-all-in.shop')) {
      return 'production';
    }
  }

  // Par défaut, environnement de développement
  return 'development';
};

const currentEnv = getCurrentEnvironment();
const config = environments[currentEnv];

// Override avec les variables d'environnement si elles existent
export const API_URL = process.env.REACT_APP_API_URL || config.API_URL;
export const DOMAIN = process.env.REACT_APP_DOMAIN || config.DOMAIN;
export const ENV = process.env.REACT_APP_ENV || config.ENV;

// Pour debug
console.log('🌍 Environment Configuration:', {
  currentEnv,
  API_URL,
  DOMAIN,
  ENV,
  hostname: typeof window !== 'undefined' ? window.location.hostname : 'N/A',
  NODE_ENV: process.env.NODE_ENV,
});

export default {
  API_URL,
  DOMAIN,
  ENV,
  isDevelopment: currentEnv === 'development',
  isProduction: currentEnv === 'production',
};
