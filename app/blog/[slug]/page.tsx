import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCompanion, MobileToc } from '@/components/ArticleLayout';
import { blogPosts, blogBySlug } from '@/lib/content';
import TocSync from '@/components/TocSync';

const displayPublishedDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
const idFor = (value: string, index: number) => `section-${index + 1}-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 56)}`;

const INLINE_LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK.lastIndex = 0;
  while ((match = INLINE_LINK.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(<a key={`${keyPrefix}-link-${index++}`} href={match[2]}>{match[1]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const bodyBanners = {
  top: { eyebrow: 'Closing checklist support', heading: 'Keep every closing file moving on time.' },
  middle: { eyebrow: 'A clear handoff', heading: 'Give every document and date one clear owner.' },
  bottom: { eyebrow: 'Closing support services', heading: 'Build a closing lane your team can review.' }
} as const;

function BodyBanner({ pos }: { pos: 'top' | 'middle' | 'bottom' }) {
  const banner = bodyBanners[pos];
  return <div className="article-banner" data-article-banner data-banner-position={pos}>
    <div className="article-banner-copy">
      <span className="article-banner-eyebrow">{banner.eyebrow}</span>
      <strong>{banner.heading}</strong>
    </div>
    <Link className="button primary article-banner-cta" data-banner-cta href="/contact-us">Plan the role</Link>
  </div>;
}

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = blogBySlug(slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: 'article', publishedTime: p.publishedAt, images: p.thumbnail ? [p.thumbnail] : undefined } } : {};
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = blogBySlug(slug);
  if (!p) notFound();
  const related = blogPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const items = [...p.sections.map((s, i) => ({ id: idFor(s.heading, i), label: s.heading })), { id: 'faq', label: 'FAQ' }];
  const middleIndex = Math.ceil(p.sections.length / 2);
  return <main id="main-content" tabIndex={-1}><TocSync />
    <header className="article-hero owner-split-hero">
      <div className="article-hero-copy">
        <p className="kicker">Closing field notes / {p.category}</p>
        <h1>{p.title}</h1>
        <p>{p.description}</p>
        <span className="meta">Published <time dateTime={p.publishedAt}>{displayPublishedDate(p.publishedAt)}</time></span>
      </div>
      {p.thumbnail && <figure className="article-hero-media">
        <Image src={p.thumbnail} alt={`${p.title} closing coordination guide`} width={1200} height={630} priority />
      </figure>}
    </header>
    <MobileToc items={items} />
    <section className="article-shell">
      <article className="prose article-body" data-article-body>
        <BodyBanner pos="top" />
        {p.sections.map((s, i) => {
          const headingId = idFor(s.heading, i);
          const section = <section key={headingId} aria-labelledby={headingId}>
            <h2 id={headingId}>{s.heading}</h2>
            {s.paragraphs.map((x, j) => <p key={`${i}-${j}`}>{renderInline(x, `${i}-${j}`)}</p>)}
            {s.subsections?.map((sub, k) => <div key={`${i}-sub-${k}`} className="article-subsection">
              <h3>{sub.heading}</h3>
              {sub.paragraphs.map((x, j) => <p key={`${i}-${k}-${j}`}>{renderInline(x, `${i}-${k}-${j}`)}</p>)}
            </div>)}
            {s.table && <div className="table-scroll" role="region" aria-label={s.table.title} tabIndex={0}>
              <table className="timeline-table">
                <caption>{s.table.title}</caption>
                <thead><tr>{s.table.columns.map((c, k) => <th key={k} scope="col">{c}</th>)}</tr></thead>
                <tbody>{s.table.rows.map((row, r) => <tr key={r}>{row.map((cell, k) => k === 0 ? <th key={k} scope="row">{cell}</th> : <td key={k}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>}
          </section>;
          if (i === middleIndex) return [<BodyBanner key={`banner-middle-${i}`} pos="middle" />, section];
          return section;
        })}
        <section aria-labelledby="faq">
          <h2 id="faq">FAQ</h2>
          {p.faq.map((x, i) => <details key={x.q}><summary>{x.q}</summary><p>{renderInline(x.a, `faq-${i}`)}</p></details>)}
        </section>
        <BodyBanner pos="bottom" />
      </article>
      <ArticleCompanion kind="Article" items={items} related={related.map((x) => ({ href: `/blog/${x.slug}`, label: x.title }))} />
    </section>
  </main>;
}
