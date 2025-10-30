import { Home } from 'lucide-react';
import { useState } from 'react';

export default function FloatingNavBadge() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <a
        href="https://soshomeclean.fr"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badge principal */}
        <div className="relative flex items-center gap-3 bg-gradient-to-r from-[#A47A4D] to-[#D08A54] text-white px-6 py-3.5 rounded-full shadow-[0_8px_30px_rgba(164,122,77,0.6)] hover:shadow-[0_8px_40px_rgba(164,122,77,0.8)] transition-all duration-300 hover:scale-105 hover:rotate-1">
          {/* Icône */}
          <Home className="w-7 h-7 text-white transition-transform duration-300 group-hover:rotate-12" />

          {/* Texte qui s'affiche au survol */}
          {isHovered && (
            <span className="whitespace-nowrap font-semibold text-sm animate-in fade-in slide-in-from-left-2 duration-300">
              Ménage à domicile →
            </span>
          )}
        </div>

        {/* Tooltip */}
        {!isHovered && (
          <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Voir notre service de ménage
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </a>
    </div>
  );
}
