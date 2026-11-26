import { LINKS } from '../constants/links';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppButtonProps {
  href?: string;
  ariaLabel?: string;
}

export function FloatingWhatsAppButton({
  href = LINKS.whatsappFloating,
  ariaLabel = 'Falar pelo WhatsApp',
}: FloatingWhatsAppButtonProps) {
  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <div className="group relative flex items-center justify-end">
        {/* Subtle desktop-only hover label */}
        <span
          aria-hidden="true"
          className="pointer-events-none mr-3 hidden translate-x-2 rounded-full border border-[#E2DCD1] bg-white px-4 py-2 text-xs font-medium text-[#1F2B24] opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block whitespace-nowrap"
        >
          Falar pelo WhatsApp
        </span>

        {/* Discrete pulsing halo */}
        <span
          aria-hidden="true"
          className="whatsapp-pulse-ring pointer-events-none absolute right-0 bottom-0 h-[60px] w-[60px] rounded-full bg-[#25D366]"
        />

        {/* Fixed 60x60 circular WhatsApp button */}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-transform duration-200 ease-out hover:scale-105 hover:bg-[#1FB859] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F2B24]"
        >
          <WhatsAppIcon className="h-[30px] w-[30px]" />
        </a>
      </div>
    </div>
  );
}
