import { Link as RLink } from 'react-router-dom';
import type { AnchorHTMLAttributes } from 'react';
export function Link({ href, ...rest }: { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <RLink to={href} {...(rest as object)} />;
}
