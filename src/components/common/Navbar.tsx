import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '/#home', label: 'Inicio' },
    { href: '/#about', label: 'Sobre mí' },
    { href: '/#services', label: 'Servicios' },
    { href: '/#projects', label: 'Proyectos' },
    { href: '/#style', label: 'Estilo' },
  ];

  const themeLabel = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,box-shadow] duration-300 ${
          scrolled || isOpen
            ? 'bg-white/85 shadow-[0_8px_30px_-12px_rgba(11,20,51,0.25)] ring-1 ring-ink-100 backdrop-blur-xl dark:bg-ink-900/85 dark:ring-ink-700'
            : 'bg-transparent'
        }`}
        aria-label="Principal"
      >
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-ink-900 dark:text-white">
          <span className="h-3 w-3 rounded-full bg-cobalt-600 dark:bg-cobalt-400" aria-hidden="true" />
          Danna Alvarez
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-ink-600 transition-colors hover:bg-mist hover:text-ink-900 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-mist dark:text-ink-100 dark:hover:bg-ink-800"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <a href="/#contact" className="btn-primary hidden px-5 py-2.5 text-[0.95rem] md:inline-flex">
            Contacto
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 hover:bg-mist dark:text-ink-100 dark:hover:bg-ink-800 md:hidden"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white p-3 shadow-xl ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-700 md:hidden">
          <ul>
            {[...navItems, { href: '/#contact', label: 'Contacto' }].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-display text-lg font-semibold text-ink-900 hover:bg-mist dark:text-white dark:hover:bg-ink-800"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
