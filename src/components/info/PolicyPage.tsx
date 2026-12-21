import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { POLICIES } from '../../data/info';
import type { PolicyId } from '../../data/info';
import { InfoHeading } from './InfoHeading';

export function PolicyPage({ id }: { id: PolicyId }) {
  const doc = POLICIES[id];
  return (
    <Box component="article" sx={{ fontSize: '0.875rem', color: 'text.secondary', lineHeight: 1.7,
      '& p': { mb: 1.25 }, '& ul': { pl: 2.5, mb: 1.25 }, '& li': { mb: .75 } }}>
      <InfoHeading>{doc.title}</InfoHeading>
      {doc.intro.map((text) => <Typography variant="inherit" key={text}>{text}</Typography>)}
      {doc.sections.map(({ h, blocks }, sectionIndex) => {
        const headingId = id + '-' + sectionIndex;
        return (
          <Box component="section" key={h} aria-labelledby={headingId} sx={{ mt: 4.5 }}>
            <Typography component="h2" id={headingId} sx={{ color: 'text.primary', mb: 1.5, fontSize: '1.0625rem', fontWeight: 700 }}>
              {sectionIndex + 1}. {h}
            </Typography>
            {blocks.map(({ sub, p, list, note }, blockIndex) => (
              <Box key={blockIndex}>
                {sub && <Typography component="h3" sx={{ color: 'text.primary', fontSize: '0.9375rem', fontWeight: 700, mt: 2.75, mb: 1 }}>
                  {String.fromCharCode(97 + blocks.slice(0, blockIndex).filter((block) => block.sub).length)}. {sub}
                </Typography>}
                {p && <Typography variant="inherit">{p}</Typography>}
                {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
                {note && <Typography variant="inherit">{note}</Typography>}
              </Box>
            ))}
          </Box>
        );
      })}
    </Box>
  );
}
