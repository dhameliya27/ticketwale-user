'use client';

import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import { FAQ_SECTIONS } from '../../data/info';

export function FaqToc() {
  const [active, setActive] = useState(FAQ_SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-90px 0px -65% 0px' });
    for (const { id } of FAQ_SECTIONS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <Box component="nav" aria-label="On this page" sx={{ display: { xs: 'none', xl: 'block' }, position: 'sticky', top: 94,
      '& ul': { listStyle: 'none', p: 0, m: 0 } }}>
      <ul>
        {FAQ_SECTIONS.map(({ id, title }) => (
          <li key={id}>
            <Box component="a" href={'#' + id} aria-current={id === active ? 'location' : undefined} onClick={() => setActive(id)}
              sx={{ display: 'block', px: 1.25, py: .875, borderLeft: '2px solid', borderColor: id === active ? 'primary.main' : 'divider',
                color: id === active ? 'primary.main' : 'text.secondary', textDecoration: 'none', fontSize: '0.8125rem',
                '&:hover': { color: 'primary.main', bgcolor: 'background.paper' } }}>
              {title}
            </Box>
          </li>
        ))}
      </ul>
    </Box>
  );
}
