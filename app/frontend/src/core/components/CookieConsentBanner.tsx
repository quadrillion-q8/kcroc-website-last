// File: app/frontend/src/core/components/CookieConsentBanner.tsx
import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { isArabicPath } from '../../utils/locale';
import {
  getConsentState,
  setConsentState,
} from '../privacy/consent';

declare global {
  interface WindowEventMap {
    'kcroc:open-consent-preferences': CustomEvent;
  }
}

export const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { pathname } = useLocation();
  const isArabic = isArabicPath(pathname);

  useEffect(() => {
    const stored = getConsentState();
    setIsVisible(stored === 'unknown');

    const handleOpen = () => setIsVisible(true);
    window.addEventListener('kcroc:open-consent-preferences', handleOpen);

    return () => window.removeEventListener('kcroc:open-consent-preferences', handleOpen);
  }, []);

  const handleAccept = () => {
    setConsentState('granted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    setConsentState('denied');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="kcroc-cookie-banner fixed inset-x-0 bottom-0 z-[100] border-t border-white/15 bg-slate-900 px-4 pt-4 font-sans sm:px-6 sm:pt-6"
      role="region"
      aria-labelledby="cookie-consent-title"
      aria-live="polite"
      dir={isArabic ? 'rtl' : undefined}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center sm:gap-6">
        <div className="flex items-start gap-4">
          <Shield className="mt-1 hidden size-[18px] shrink-0 text-brand-accent sm:block" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3 id="cookie-consent-title" className="mb-1 text-base font-semibold tracking-normal text-white sm:text-lg">
              {isArabic ? 'الخصوصية وخيارات ملفات تعريف الارتباط' : 'Privacy and cookie choices'}
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200 rtl:text-[15px]">
              {isArabic
                ? 'نقيس الزيارات دون تحديد هويتك أو استخدام ملفات تعريف الارتباط حتى تختار. عند القبول، نستخدم هذه الملفات للتحليلات وقياس الإعلانات. يمكنك تغيير اختيارك في'
                : 'We use anonymous, cookie-free measurement until you choose. Accepting allows cookies for additional analytics and advertising measurement. You can change your choice in our'}{' '}
              <Link to={isArabic ? '/ar/privacy-policy' : '/privacy-policy'} className="text-brand-accent underline underline-offset-2 hover:text-white">
                {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>.
            </p>
          </div>
        </div>

        <div className="flex w-full shrink-0 gap-2 sm:gap-3 md:w-auto">
          <button
            type="button"
            onClick={handleDecline}
            className="min-h-[48px] flex-1 touch-manipulation rounded-lg border border-slate-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:px-6 md:flex-none"
          >
            {isArabic ? (
              'رفض'
            ) : (
              <>
                <span className="sm:hidden">Reject</span>
                <span className="hidden sm:inline">Reject optional</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="min-h-[48px] flex-1 touch-manipulation rounded-lg border border-transparent bg-brand-primary px-4 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:px-6 md:flex-none"
          >
            {isArabic ? (
              'قبول'
            ) : (
              <>
                <span className="sm:hidden">Accept</span>
                <span className="hidden sm:inline">Accept optional</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
