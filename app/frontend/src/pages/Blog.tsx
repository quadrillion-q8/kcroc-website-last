import { imageDimensions } from '../utils/imageDimensions';
// File: app/frontend/src/pages/Blog.tsx

import React, { useMemo } from 'react';
import './KCROCEditorialRollout.css';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

import { ROUTES, getBlogRoute } from '../constants/routes';
import { EDITORIAL_CARDS } from '../data/editorialCards.generated';
import { NAV_GRAPH } from '../data/navGraph.generated';
import { EDITORIAL_DIRECTORY } from '../data/editorialDirectory.generated';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { SEOEngine } from '../core/components/IndexSEOEngine';

// Single source of truth for business identity — see graph.ts 'biz-kcroc'.
const business = NAV_GRAPH.business!;

// Canonical Person @id for the real author bio page.
const IMRAN_AUTHOR_ID =
  'https://www.computerrepairkuwait.com/author/imran#person';

interface ExtraGuideCard {
  entityId: string;
  href: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

const EXTRA_GUIDES: ExtraGuideCard[] = [
  {
    entityId: 'guide-laptop-buying',
    href: '/blog/laptop-buying-guide-kuwait-2026',
    image: '/images/blog/laptop-buying-guide-kuwait-2026.webp',
    category: 'Buying Guide',
    date: '2026-08-07',
    readTime: '23 min read',
  },
  {
    entityId: 'guide-intel-vs-amd',
    href: '/blog/intel-core-ultra-vs-amd-ryzen-ai',
    image:
      '/images/blog/intel-core-ultra-vs-amd-ryzen-ai-comparison.webp',
    category: 'Hardware Comparison',
    date: '2026-08-07',
    readTime: '20–24 min read',
  },
  {
    entityId: 'guide-laptop-buying-ar',
    href: '/blog/ar/laptop-buying-guide-kuwait-2026',
    image:
      '/images/blog/laptop-buying-guide-kuwait-arabic-2026.webp',
    category: 'دليل الشراء',
    date: '2026-10-21',
    readTime: 'قراءة 26 دقيقة',
  },
];

interface BlogCardItem {
  key: string;
  href: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export default function Blog() {
  /*
   * Build the canonical blog URL without a template literal.
   * This avoids the parser issue reported by Vercel at Blog.tsx:79.
   */
  const pageUrl = business.websiteUrl + ROUTES.BLOG;

  const displayPosts: BlogCardItem[] = useMemo(() => {
    const fromBlogPosts: BlogCardItem[] = EDITORIAL_CARDS.filter((post) => post.contentType !== 'guide' && post.contentType !== 'news').map((post) => ({
      key: post.slug,
      href: getBlogRoute(post.slug),
      title: post.title,
      excerpt: post.excerpt,
      image: post.image,
      category: post.category,
      date: post.date,
      readTime: post.readTime,
    }));

    const blogPostHrefs = new Set(fromBlogPosts.map((post) => post.href));

    const fromGraph: BlogCardItem[] = EXTRA_GUIDES.flatMap((guide) => {
      // A few older custom pages are also present in EDITORIAL_CARDS. Keep the
      // Blog index one-card-per-URL rather than rendering the same article twice.
      if (blogPostHrefs.has(guide.href)) {
        return [];
      }

      const entity = EDITORIAL_DIRECTORY.pages.find(
        (page) => page.id === guide.entityId
      );

      if (!entity) {
        return [];
      }

      return [
        {
          key: guide.entityId,
          href: guide.href,
          title: entity.title,
          excerpt: entity.description,
          image: guide.image,
          category: guide.category,
          date: guide.date,
          readTime: guide.readTime,
        },
      ];
    });

    return [...fromBlogPosts, ...fromGraph].sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, []);

  const SCHEMA_DATA = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': pageUrl + '#collection',
          name: 'KCROC Tech Blog - Computer Repair Guides Kuwait',
          description:
            'Expert computer repair guides, laptop fixes, MacBook troubleshooting, and PC performance tips in Kuwait.',
          url: pageUrl,
          isPartOf: {
            '@type': 'WebSite',
            '@id': business.websiteUrl + '/#website',
          },
        },

        {
          '@type': 'ItemList',
          '@id': pageUrl + '#itemlist',
          name: 'KCROC Blog Posts',
          itemListElement: displayPosts.map((post, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: post.title,
            url: business.websiteUrl + post.href,
          })),
        },

        ...EDITORIAL_CARDS.filter((post) => post.contentType !== 'guide' && post.contentType !== 'news').map((post) => ({
          '@type': 'BlogPosting',
          '@id':
            business.websiteUrl +
            getBlogRoute(post.slug) +
            '#post',
          headline: post.title,
          description: post.excerpt,
          image: post.image,
          url: business.websiteUrl + getBlogRoute(post.slug),
          datePublished: post.date,

          author:
            post.author === 'Imran Natiq'
              ? {
                  '@type': 'Person',
                  '@id': IMRAN_AUTHOR_ID,
                }
              : {
                  '@type': 'Organization',
                  name:
                    post.author ||
                    business.legalName,
                },

          publisher: {
            '@type': 'Organization',
            name: business.legalName,
            url: business.websiteUrl,
          },

          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id':
              business.websiteUrl +
              getBlogRoute(post.slug),
          },
        })),
      ],
    }),
    [pageUrl, displayPosts]
  );

  return (
    <div className="w-full min-h-screen bg-transparent text-slate-200 pt-8 sm:pt-16 lg:pt-32 pb-8 sm:pb-16 lg:pb-24" data-kcroc-rollout="blog-index">
      <SEOEngine entityId="page-blog" />

      <SchemaMarkup schema={SCHEMA_DATA} />

      {/* =========================
          BREADCRUMBS
      ========================= */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-6xl mx-auto px-6 mb-8 relative z-10"
      >
        <ol className="flex items-center space-x-2 text-sm text-slate-400 font-medium">
          <li>
            <Link
              to={ROUTES.HOME}
              className="hover:text-cyan-400 transition-colors"
            >
              Home
            </Link>
          </li>

          <li
            className="text-slate-600"
            aria-hidden="true"
          >
            /
          </li>

          <li
            aria-current="page"
            className="text-cyan-400"
          >
            Blog
          </li>
        </ol>
      </nav>

      {/* =========================
          HERO
      ========================= */}
      <section className="relative px-6 text-center mb-20 z-10">
        <div
          className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-cyan-600/20 blur-[80px] rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-cyan-500/30 px-5 py-2 rounded-full text-cyan-400 text-xs font-black uppercase tracking-widest mb-6">
            <BookOpen
              size={14}
              aria-hidden="true"
            />
            Tech Insights
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6">
            KCROC Tech{' '}
            <span className="text-cyan-400">
              Blog
            </span>
          </h1>

          <p className="text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto">
            Practical laptop, MacBook and PC troubleshooting, hardware explainers and buying advice for people in Kuwait. Start with a symptom, compare your options, or learn what to check before arranging a repair.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/problems" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-bold text-white transition hover:border-cyan-500/50 hover:text-cyan-300">
              Browse common problems <ArrowRight size={15} className="ml-2" aria-hidden="true" />
            </Link>
            <Link to="/services" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-bold text-white transition hover:border-cyan-500/50 hover:text-cyan-300">
              Explore repair services <ArrowRight size={15} className="ml-2" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================
          READER PATHWAYS
      ========================= */}
      <section className="max-w-6xl mx-auto px-6 mb-12" aria-label="Choose a guide">
        <div className="grid gap-4 md:grid-cols-3">
          <Link to="/guides/why-is-my-laptop-so-hot" className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-cyan-500/50">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Troubleshooting</span>
            <h2 className="mt-2 text-lg font-bold text-white group-hover:text-cyan-300">Laptop running hot?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">Review common causes of overheating and the safe checks to try before booking a repair.</p>
            <span className="mt-4 inline-flex items-center text-sm font-bold text-cyan-400">Read overheating guide <ArrowRight size={14} className="ml-1" aria-hidden="true" /></span>
          </Link>
          <Link to="/laptop-repair-kuwait" className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-cyan-500/50">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Repair options</span>
            <h2 className="mt-2 text-lg font-bold text-white group-hover:text-cyan-300">Need a laptop assessment?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">See the laptop repair service page for common faults and how to arrange an assessment.</p>
            <span className="mt-4 inline-flex items-center text-sm font-bold text-cyan-400">Laptop repair details <ArrowRight size={14} className="ml-1" aria-hidden="true" /></span>
          </Link>
          <Link to="/book" className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-cyan-500/50">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Next step</span>
            <h2 className="mt-2 text-lg font-bold text-white group-hover:text-cyan-300">Ready to ask a technician?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">Send the device type, symptoms and your area so the team can discuss pickup and diagnosis.</p>
            <span className="mt-4 inline-flex items-center text-sm font-bold text-cyan-400">Start a repair enquiry <ArrowRight size={14} className="ml-1" aria-hidden="true" /></span>
          </Link>
        </div>
      </section>

      {/* =========================
          BLOG GRID
      ========================= */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.map((post, index) => (
            <article
              key={post.key}
              className="bg-slate-900/40 border border-slate-700/50 rounded-xl overflow-hidden hover:border-[#c9804d] transition-colors duration-150 motion-reduce:transition-none flex flex-col"
            >
              {/* IMAGE */}
              <Link
                to={post.href}
                className="block aspect-[16/9] overflow-hidden bg-brand-dark"
                rel="bookmark"
              >
                {displayPosts.slice(0, index).some(previous => previous.image === post.image) ? (
                  <div className="flex h-full w-full items-center justify-center bg-slate-800" aria-label={post.title}><BookOpen className="h-12 w-12 text-slate-400" aria-hidden="true" /></div>
                ) : <img {...imageDimensions(post.image)}
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />}
              </Link>

              {/* CONTENT */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                  <span className="text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>

                  <span className="flex items-center gap-1">
                    <Calendar
                      size={12}
                      aria-hidden="true"
                    />

                    {new Date(
                      post.date
                    ).toLocaleDateString(
                      'en-US',
                      {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      }
                    )}
                  </span>
                </div>

                <Link to={post.href}>
                  <h2 className="text-xl font-bold text-white mb-3 hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>

                {/* FOOTER */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50 mt-auto">
                  <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                    <Clock
                      size={12}
                      aria-hidden="true"
                    />
                    {post.readTime}
                  </span>

                  <Link
                    to={post.href}
                    className="text-sm font-semibold text-cyan-400 flex items-center gap-1 underline-offset-4 hover:underline"
                    rel="bookmark"
                  >
                    Read Post{' '}
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
