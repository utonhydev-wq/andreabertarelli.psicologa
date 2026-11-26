import { CONTACT_INFO, LINKS } from '../constants/links';

const NAV_ITEMS = [
  { label: 'Atendimentos', href: '#atendimentos' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Avaliações', href: '#avaliacao' },
  { label: 'Instagram', href: '#instagram' },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DCD1]/80 bg-[#F7F4EE]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:h-20 sm:px-8 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-serif text-[1.45rem] font-medium tracking-[-0.01em] text-[#1F2B24] transition-colors duration-200 hover:text-[#3B5647] whitespace-nowrap shrink-0 sm:text-[1.65rem]"
        >
          {CONTACT_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[0.9375rem] font-normal text-[#526158] transition-colors duration-200 hover:text-[#1F2B24] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#3B5647] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href={LINKS.whatsappContact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#3B5647] px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-[#2C4336] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            Agendar
          </a>
        </div>
      </div>
    </header>
  );
}
