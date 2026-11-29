import type { BlogPost } from '../constants/blogPosts';

export type EditorialFormat = 'news' | 'technical-guide' | 'engineering-analysis';

// Format is independent of the published route. Never migrate a ranking URL
// just to match a format label. Existing news archive articles are classified
// explicitly based on their actual editorial purpose.
const FORMAT_OVERRIDES: Readonly<Record<string, EditorialFormat>> = {
  'windows-11-26h2-iso-released': 'technical-guide',
  'nvidia-dlss-5-neural-rendering-explained': 'engineering-analysis',
  'ibm-quantum-system-two-nighthawk-r2-chicago': 'engineering-analysis',
  'microsoft-windows-surface-event-october-7-2026': 'engineering-analysis',
};

export const EDITORIAL_FORMAT_LABEL: Record<EditorialFormat, string> = {
  news: 'Technology news',
  'technical-guide': 'Technical guide',
  'engineering-analysis': 'Engineering analysis',
};

export function editorialFormat(post: Pick<BlogPost, 'slug' | 'contentType' | 'editorialFormat'>, isGuideRoute = false): EditorialFormat {
  return post.editorialFormat ?? FORMAT_OVERRIDES[post.slug] ??
    (isGuideRoute || post.contentType === 'guide' ? 'technical-guide' :
      post.contentType === 'news' ? 'news' : 'engineering-analysis');
}
