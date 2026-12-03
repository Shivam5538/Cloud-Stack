import React from 'react';
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs text-text-secondary">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-text-primary transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-text-primary">{item.label}</span>
          )}
          {idx < items.length - 1 && (
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
