import { Dna } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Technology', href: '#technology' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 bg-white border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">

          {/* Brand */}
          <div className="space-y-4 max-w-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-zinc-950 flex items-center justify-center text-white">
                <Dna className="w-4 h-4" />
              </div>
              <span className="font-bold tracking-tight text-lg text-zinc-950">
                VORTEX<span className="text-zinc-500 font-normal ml-0.5">BIO</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Computational biotechnology company decoding cellular dynamics and engineering molecular futures.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-500 hover:text-zinc-950 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} VORTEX BIO. All rights reserved.
          </p>
          <p className="text-[11px] text-zinc-400 font-mono">
            Cambridge, MA · San Francisco, CA
          </p>
        </div>

      </div>
    </footer>
  );
};
