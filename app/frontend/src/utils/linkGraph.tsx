// File: app/frontend/src/utils/linkGraph.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { LINK_TERMS } from '../data/linkTerms.generated';

const terms = LINK_TERMS.map(entity => {
  const escaped = entity.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return { ...entity, regex: new RegExp(`\\b(${escaped})\\b`, 'gi') };
});

interface AutoLinkProps {
  text: string;
  currentEntityId?: string; // Pass this to prevent the page from linking to itself
  excludeEntityIds?: string[]; // Context-specific links that should not be auto-inserted
}

/**
 * AI-Ready Semantic Internal Linking Engine
 * Automatically scans text and wraps Knowledge Graph entities in SEO-optimized React Router Links.
 */
export const AutoLink: React.FC<AutoLinkProps> = ({ text, currentEntityId, excludeEntityIds }) => {
  
  const renderLinkedText = () => {
    let parts: React.ReactNode[] = [text];
    const linkedEntityIds = new Set<string>(); // Tracks linked entities to prevent duplicate links in one block

    terms.forEach(entity => {
      if (entity.id === currentEntityId || excludeEntityIds?.includes(entity.id)) return;
      const { phrase, id: entityId, url, title, regex } = entity;
      if (linkedEntityIds.has(entityId) || text.search(regex) < 0) return;

      let matchedInThisPass = false;

      parts = parts.flatMap((part): React.ReactNode[] => {
        if (typeof part !== 'string') return [part]; // Skip if it's already a <Link>
        if (matchedInThisPass) return [part]; // Stop searching if we already linked this entity

        const splitText = part.split(regex);
        if (splitText.length === 1) return [part]; // No match found

        return splitText.map((chunk, i) => {
          if (chunk.toLowerCase() === phrase.toLowerCase() && !matchedInThisPass) {
            matchedInThisPass = true;
            linkedEntityIds.add(entityId); // Mark entity as linked
            
            return (
              <Link
                key={`${entityId}-${i}`}
                to={url}
                className="text-cyan-400 hover:text-cyan-300 font-medium underline decoration-cyan-500/30 underline-offset-4 transition-colors"
                title={`Learn more about ${title}`}
              >
                {chunk}
              </Link>
            );
          }
          return chunk;
        });
      });
    });

    return parts;
  };

  return <>{renderLinkedText()}</>;
};
