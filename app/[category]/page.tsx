import { notFound } from 'next/navigation';
import Browse from '@/components/Browse';
import { CATEGORIES } from '@/app/lib/catalog';

export const dynamicParams = false;

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.slug !== 'components').map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  return {
    title: cat ? cat.label : 'Components',
    description: cat ? `${cat.label}: ${cat.blurb}` : undefined,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  if (!CATEGORIES.some((c) => c.slug === category)) notFound();
  return <Browse initialCategory={category} />;
}
