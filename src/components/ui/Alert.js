import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

/**
 * Composant Alert - Affiche des messages d'alerte stylisés
 *
 * @param {Object} props
 * @param {string} props.type - Type d'alerte: 'success', 'error', 'warning', 'info'
 * @param {string} props.title - Titre de l'alerte (optionnel)
 * @param {string|React.ReactNode} props.children - Contenu de l'alerte
 * @param {boolean} props.dismissible - Afficher un bouton de fermeture
 * @param {function} props.onDismiss - Callback appelé lors de la fermeture
 * @param {string} props.className - Classes CSS supplémentaires
 */
export function Alert({
  type = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
  className = '',
}) {
  const variants = {
    success: {
      container: 'bg-green-50 border-green-200 text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-600',
    },
    error: {
      container: 'bg-red-50 border-red-200 text-red-800',
      icon: AlertCircle,
      iconColor: 'text-red-600',
    },
    warning: {
      container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      icon: AlertTriangle,
      iconColor: 'text-yellow-600',
    },
    info: {
      container: 'bg-blue-50 border-blue-200 text-blue-800',
      icon: Info,
      iconColor: 'text-blue-600',
    },
  };

  const variant = variants[type] || variants.info;
  const Icon = variant.icon;

  return (
    <div
      className={`flex items-start gap-3 border rounded-xl p-4 ${variant.container} ${className}`}
      role="alert"
    >
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${variant.iconColor}`} />

      <div className="flex-1 min-w-0">
        {title && <div className="font-semibold mb-1">{title}</div>}
        <div className="text-sm">{children}</div>
      </div>

      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 p-1 hover:bg-black/5 rounded-lg transition-colors"
          aria-label="Fermer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Composants pré-configurés pour chaque type d'alerte
 */
export function SuccessAlert(props) {
  return <Alert type="success" {...props} />;
}

export function ErrorAlert(props) {
  return <Alert type="error" {...props} />;
}

export function WarningAlert(props) {
  return <Alert type="warning" {...props} />;
}

export function InfoAlert(props) {
  return <Alert type="info" {...props} />;
}

export default Alert;
