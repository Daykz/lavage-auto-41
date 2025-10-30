import { Button } from '@/components/ui/button';

// Déclaration TypeScript pour l'API Calendly globale
declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

interface CalendlyButtonProps {
  text?: string;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost';
  size?: 'sm' | 'lg' | 'default';
  className?: string;
  icon?: React.ReactNode;
  'data-testid'?: string;
  calendlyUrl?: string;
}

export default function CalendlyButton({
  text = 'Réserver maintenant',
  variant = 'default',
  size = 'default',
  className = '',
  icon,
  'data-testid': testId,
  calendlyUrl
}: CalendlyButtonProps) {
  const url = calendlyUrl || import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com/yassin-agour/formule-express';

  const handleClick = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url });
    } else {
      console.error('Calendly script not loaded');
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      data-testid={testId}
      type="button"
      onClick={handleClick}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </Button>
  );
}
