'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { useState } from 'react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/info';
import { InfoHeading } from './InfoHeading';
import { InfoIcon } from './InfoIcon';

export function BlogIndex() {
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);
  const posts = category === BLOG_CATEGORIES[0] ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <>
      <InfoHeading eyebrow="Discover &amp; get inspired">Blogs</InfoHeading>
      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }} role="group" aria-label="Filter articles">
        {BLOG_CATEGORIES.map((item) => (
          <Button key={item} variant={item === category ? 'contained' : 'outlined'} aria-pressed={item === category}
            onClick={() => setCategory(item)} size="small" sx={{ borderRadius: '999px' }}>
            {item}
          </Button>
        ))}
      </Stack>
      {posts.length ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', xl: 'repeat(3,minmax(0,1fr))' }, gap: 2 }}>
          {posts.map(({ slug, category: tag, title, excerpt }) => (
            <Card component="article" variant="outlined" key={slug} sx={{ display: 'flex', flexDirection: 'column',
              borderRadius: '16px', transition: 'border-color 140ms', '&:hover': { borderColor: 'primary.main' } }}>
              <Box aria-hidden="true" sx={{ height: 132, bgcolor: 'action.hover' }} />
              <Stack spacing={1.5} sx={{ p: 2.25, flex: 1 }}>
                <Typography sx={{ fontSize: '.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'primary.main' }}>{tag}</Typography>
                <Typography component="h2" sx={{ fontSize: '1.0625rem', fontWeight: 700, lineHeight: 1.3 }}>
                  <Box component={Link} href={'/blog/' + slug} sx={{ color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                    {title}
                  </Box>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>{excerpt}</Typography>
                <Box component={Link} href={'/blog/' + slug} sx={{ display: 'inline-flex', alignItems: 'center', gap: .5, color: 'primary.main',
                  fontSize: '0.8125rem', fontWeight: 700, textDecoration: 'none' }}>Read the guide <InfoIcon name="ChevronRight" size={14} /></Box>
              </Stack>
            </Card>
          ))}
        </Box>
      ) : <Typography variant="body2" color="text.secondary">No articles in this category yet.</Typography>}
    </>
  );
}
