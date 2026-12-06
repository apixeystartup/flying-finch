interface HeaderProps {
  onNavigate?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Why us', href: '#difference' },
];

export function Header({ onNavigate }: HeaderProps) {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href.replace('#', ''));
  };

  return (
    <header className="relative z-10 flex items-center justify-between gap-8 px-gutter-lg lg:px-12 py-6 border-b border-outline-variant/60">
      <a
        href="#home"
        aria-label="Flying Finch home"
        onClick={(e) => handleAnchorClick(e, '#home')}
        className="flex items-center gap-3 text-on-surface transition-opacity duration-state-change hover:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
      >
        <span className="w-9 h-9 border border-on-surface/60 flex items-center justify-center font-label text-label-sm">
          F
        </span>
        <span className="font-headline text-body-md tracking-widest font-semibold">
          FLYING <span className="font-normal text-on-surface-variant">FINCH</span>
        </span>
      </a>

      <nav
        aria-label="Main navigation"
        className="hidden md:flex items-center gap-7 font-label text-label-sm text-on-surface/80"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleAnchorClick(e, link.href)}
            className="whitespace-nowrap shrink-0 hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center shrink-0">
        <a
          href="#contact"
          onClick={(e) => handleAnchorClick(e, '#contact')}
          className="hidden md:inline-flex items-center justify-center border border-on-surface/50 px-4 py-2 font-label text-label-sm text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          Contact
        </a>

        <a
          href="#contact"
          onClick={(e) => handleAnchorClick(e, '#contact')}
          className="md:hidden inline-flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          <span>LET&apos;S TALK</span>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            north_east
          </span>
        </a>
      </div>
    </header>
  );
}
