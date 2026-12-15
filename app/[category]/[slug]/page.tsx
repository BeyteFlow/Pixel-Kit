import Link from 'next/link';
import { notFound } from 'next/navigation';
import RbLive from '@/components/RbLive';
import DetailCode from '@/components/DetailCode';
import RbThumb from '@/components/RbThumb';
import ART from '@/components/art';
import rbManifest from '@/app/lib/rb-manifest.json';
import {
  CATEGORIES,
  COMPONENTS,
  getByCategory,
  getComponent,
  neighbours,
} from '@/app/lib/catalog';

export const dynamicParams = false;

type PageProps = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ category: c.category, slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category, slug } = await params;
  const component = getComponent(category, slug);
  if (!component) return {};
  return {
    title: component.name,
    description: `${component.name}: ${component.description}`,
    alternates: { canonical: `/${category}/${slug}` },
  };
}

const DocsArrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" /></svg>
);

function Preview({ name, category }: { name: string; category: string }) {
  const cat = CATEGORIES.find((c) => c.slug === category);
  return (
    <div className="preview-live" aria-hidden="true">
      <div className="preview-glow" />
      <span className="preview-kicker">{cat?.label}</span>
      <span className="preview-name">{name}</span>
      <span className="preview-hint">Preview · open the live demo to play</span>
    </div>
  );
}

export default async function ComponentPage({ params }: PageProps) {
  const { category, slug } = await params;
  const component = getComponent(category, slug);
  if (!component) notFound();

  const cat = CATEGORIES.find((c) => c.slug === category);
  const related = getByCategory(category)
    .filter((c) => c.slug !== component.slug)
    .slice(0, 4);
  const { prev, next } = neighbours(component);
  const total = getByCategory(category).length;
  const realUrl = `https://www.reactbits.dev/${category}/${slug}`;
  const rb = rbManifest.find((m) => m.slug === slug);

  return (
    <main className="detail">
      <div className="container">
        <div className="crumb">
          <Link href="/components">All components</Link>
          <span>/</span>
          <span>{cat?.label}</span>
          <span>/</span>
          <span>{component.name}</span>
        </div>

        <div className="detail-head">
          <div>
            <h1>{component.name}</h1>
            <p className="detail-desc">{component.description}</p>
            <div className="detail-tags">
              <span className="badge-soft">Free</span>
              <span className="badge-soft">{cat?.label}</span>
              <span className="badge-soft">JS + TS</span>
              <span className="badge-soft">CSS + Tailwind</span>
            </div>
          </div>
          <a className="btn btn-ghost" href={realUrl} target="_blank" rel="noopener">
            View original demo <DocsArrow />
          </a>
        </div>

        <div className="stage">
          <RbLive slug={slug} bleed={category === 'backgrounds'} fallback={<Preview name={component.name} category={category} />} />
        </div>

        <div className="detail-grid">
          <div>
            <DetailCode name={component.name} slug={slug} category={category} />
          </div>
          <aside className="detail-side">
            <div className="panel side-card">
              <div className="panel-head"><span>Details</span></div>
              <div className="panel-body">
                <div className="facts">
                  <div><span>Category</span><b>{cat?.label}</b></div>
                  <div><span>In category</span><b>{total} components</b></div>
                  <div><span>Flavors</span><b>JS / TS · CSS / TW</b></div>
                  <div><span>License</span><b>Free, MIT</b></div>
                  <div><span>Dependencies</span><b>{rb?.deps.length ? rb.deps.join(', ') : 'None'}</b></div>
                </div>
              </div>
            </div>

            <div className="panel side-card side-more">
              <div className="panel-head"><span>More {cat?.label}</span></div>
              <div className="panel-body side-list">
                {getByCategory(category).slice(0, 7).map((c) => (
                  <Link key={c.slug} href={`/${c.category}/${c.slug}`}>
                    {c.name}<span>→</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="pager">
          <Link href={`/${prev.category}/${prev.slug}`}>← {prev.name}</Link>
          <Link href={`/${next.category}/${next.slug}`}>{next.name} →</Link>
        </div>

        <div className="related">
          <h2>Related</h2>
          <div className="rel-grid">
            {related.map((c) => (
              <Link className="c-card" key={c.slug} href={`/${c.category}/${c.slug}`}>
                <RbThumb slug={c.slug} art={ART[c.category]} />
                <span className="c-foot"><b>{c.name}</b><span className="c-cat">{c.categoryLabel}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
