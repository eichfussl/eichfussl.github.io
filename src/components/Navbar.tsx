import { useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTENT, SITE_META } from '../data/content';

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = CONTENT[lang];
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#showcase', label: copy.nav.showcase },
    { href: '#projects', label: copy.nav.projects },
    { href: '#sites-map', label: copy.nav.sitesMap },
    { href: '#experience', label: copy.nav.experience },
    { href: '#skills', label: copy.nav.skills },
    { href: '#contact', label: copy.nav.contact },
  ];

  const themeToggleLabel =
    lang === 'de'
      ? theme === 'dark'
        ? 'Zum hellen Design wechseln'
        : 'Zum dunklen Design wechseln'
      : theme === 'dark'
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFBF9]/85 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#090F1A]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-slate-900 transition-colors hover:text-[#0F766E] dark:text-slate-100 dark:hover:text-emerald-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] font-mono text-xs font-semibold tracking-tight text-emerald-400 shadow-sm transition-transform group-hover:scale-105 dark:border dark:border-slate-700 dark:bg-slate-900">
            LE
          </span>
          <span className="font-display text-sm font-bold tracking-tight sm:text-base">
            Lennart Eichfuss
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F766E] dark:text-slate-300 dark:hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                lang === 'en'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('de')}
              className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                lang === 'de'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              DE
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0B1320]">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F766E] dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F766E] dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-emerald-400"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
