// File: src/components/ui/section-header.tsx
import * as React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow?: string;
  /** Eyebrow accent within the KCROC metallic palette. */
  tone?: 'copper' | 'gold' | 'ink';
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Reusable eyebrow + H2 + description block. Carries no font-size classes
 * of its own — sizing comes from the global `h2` rule in index.css — so it
 * stays in sync automatically if the type scale ever changes.
 */
export function SectionHeader({
  eyebrow,
  tone = 'copper',
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  return (
    <div className={cn('mb-8 sm:mb-12', isCenter ? 'text-center' : 'text-start', className)}>
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-semibold mb-2 sm:mb-3',
            tone === 'ink' ? 'text-[#8f4f2c]' : tone === 'gold' ? 'text-[#dfa86f]' : 'text-[#c9804d]'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2>{title}</h2>
      {description && (
        <p className={cn('mt-3 max-w-[68ch] text-slate-400 text-sm sm:text-base leading-relaxed', isCenter && 'max-w-xl mx-auto')}>
          {description}
        </p>
      )}
    </div>
  );
}
