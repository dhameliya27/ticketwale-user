import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { InfoHeading } from '../../../../components/info/InfoHeading';
import { BLOG_POSTS } from '../../../../data/info';

type BlogParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogParams): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : { title: 'Blog' };
}

export default async function BlogArticlePage({ params }: BlogParams) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', xl: 'minmax(0, 1fr) 210px' }, gap: 6 }}>
      <Box component="article" sx={{ maxWidth: 760, color: 'text.secondary', fontSize: '0.875rem', lineHeight: 1.7,
        '& p': { mb: 1.5 }, '& li': { mb: .75 } }}>
        <Box component="nav" aria-label="Breadcrumb" sx={{ mb: 2.25, color: 'text.secondary', '& a': { color: 'primary.main' } }}>
          <Link href="/blog">Blogs</Link> <span aria-hidden="true">›</span> <span aria-current="page">{post.title}</span>
        </Box>
        <Box sx={{ color: 'text.primary' }}><InfoHeading eyebrow={post.category}>{post.title}</InfoHeading></Box>
        {post.intro.map((paragraph) => <Typography variant="inherit" key={paragraph}>{paragraph}</Typography>)}
        {post.body.map(({ h, p, list, after }, index) => (
          <Box component="section" key={h} sx={{ mt: 3.75 }}>
            <Typography component="h2" sx={{ fontSize: '1.0625rem', color: 'text.primary', fontWeight: 700, mb: 1 }}>{index + 1}. {h}</Typography>
            {p.map((paragraph) => <Typography variant="inherit" key={paragraph}>{paragraph}</Typography>)}
            {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
            {after && <Typography variant="inherit">{after}</Typography>}
          </Box>
        ))}
      </Box>
      <Box aria-hidden="true" sx={{ display: { xs: 'none', xl: 'block' }, bgcolor: 'action.hover', borderRadius: '12px', height: 290 }} />
    </Box>
  );
}
