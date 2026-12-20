import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
      <div className="inline-block px-4 py-1.5 rounded-full bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] font-display font-bold text-sm">
        404
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold">Page not found</h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)]">
        The government service guide you are looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[12px] bg-[var(--brand-secondary)] text-white tactile-border tactile-shadow-sm tactile-press font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to CivicEase Home
      </Link>
    </div>
  );
}
