import React from 'react';
import { Medium } from '../types/quiz';
import { BrandSparkMark } from './MathIllustrations';

export type ActiveRoute = 'home' | 'units' | 'unit-detail' | 'dashboard' | 'bookmarks' | 'quiz' | 'results';

interface HeaderProps {
  activeRoute: ActiveRoute;
  medium: Medium;
  onChangeMedium: (medium: Medium) => void;
  onNavigate: (route: ActiveRoute) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  medium,
  onChangeMedium,
  onNavigate,
}) => {
  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
      isActive
        ? 'text-indigo-700 border-indigo-600'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg whitespace-nowrap shrink-0"
        >
          <BrandSparkMark className="w-7 h-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            MATHSPARK
          </span>
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={navLinkClass(activeRoute === 'home')}
          >
            {medium === 'ta' ? 'முகப்பு' : 'Home'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('units')}
            className={navLinkClass(activeRoute === 'units' || activeRoute === 'unit-detail')}
          >
            {medium === 'ta' ? 'அலகுகள்' : 'Units'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={navLinkClass(activeRoute === 'dashboard')}
          >
            {medium === 'ta' ? 'தேர்ச்சி' : 'Dashboard'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bookmarks')}
            className={navLinkClass(activeRoute === 'bookmarks')}
          >
            {medium === 'ta' ? 'சேமித்தவை' : 'Bookmarks'}
          </button>
        </nav>

        {/* Zone 3: Medium switcher + primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Select Medium"
            className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeMedium('en')}
              aria-pressed={medium === 'en'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                medium === 'en'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeMedium('ta')}
              aria-pressed={medium === 'ta'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                medium === 'ta'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('units')}
            className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            {medium === 'ta' ? 'பயிற்சி செய்க' : 'Practice Units'}
          </button>
        </div>
      </div>

      {/* Mobile compact navigation row */}
      <nav
        className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2 py-2"
        aria-label="Mobile Navigation"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
            activeRoute === 'home' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
          }`}
        >
          {medium === 'ta' ? 'முகப்பு' : 'Home'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('units')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
            activeRoute === 'units' || activeRoute === 'unit-detail'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600'
          }`}
        >
          {medium === 'ta' ? 'அலகுகள்' : 'Units'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
            activeRoute === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
          }`}
        >
          {medium === 'ta' ? 'தேர்ச்சி' : 'Dashboard'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('bookmarks')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
            activeRoute === 'bookmarks' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
          }`}
        >
          {medium === 'ta' ? 'சேமித்தவை' : 'Bookmarks'}
        </button>
      </nav>
    </header>
  );
};
