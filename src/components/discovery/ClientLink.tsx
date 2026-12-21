'use client';

import Link from 'next/link';
import type { ComponentPropsWithRef } from 'react';

export function ClientLink(props: ComponentPropsWithRef<typeof Link>) {
  return <Link {...props} />;
}
