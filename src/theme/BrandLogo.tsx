import Box from '@mui/material/Box';
import Image from 'next/image';
import { brand } from '../data/site';

export function BrandLogo({ width, height }: { width: number; height: number }) {
  return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center' }}>
    <Image className="ticketwale-show-dark" src={brand.logo} width={width} height={height} alt={brand.name} style={{ objectFit: 'contain' }} />
    <Image className="ticketwale-show-light" src="/images/brand/logo.png" width={width} height={height} alt={brand.name} style={{ objectFit: 'contain' }} />
  </Box>;
}
